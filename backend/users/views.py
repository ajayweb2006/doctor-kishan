from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from .serializers import (
    UserRegisterSerializer,
    UserProfileSerializer,
    PasswordResetRequestSerializer,
    UserListSerializer
)
from .permissions import IsAdminUserRole

User = get_user_model()

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        # Support logging in with email or username
        username_or_email = attrs.get('username')
        if '@' in username_or_email:
            try:
                user_obj = User.objects.get(email__iexact=username_or_email)
                attrs['username'] = user_obj.username
            except User.DoesNotExist:
                pass

        data = super().validate(attrs)
        data['user'] = UserProfileSerializer(self.user).data
        return data

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegisterSerializer
    permission_classes = (permissions.AllowAny,)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        user_data = UserProfileSerializer(user).data
        return Response({
            "message": "User registered successfully.",
            "user": user_data
        }, status=status.HTTP_201_CREATED)

class UserProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return self.request.user

class PasswordResetRequestView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']
        # Educational mock reset response
        return Response({
            "message": f"If an account associated with {email} exists, password reset instructions have been dispatched."
        }, status=status.HTTP_200_OK)

class AdminUserListView(generics.ListAPIView):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserListSerializer
    permission_classes = (IsAdminUserRole,)

class AdminDashboardStatsView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request):
        from facilities.models import HealthcareFacility
        from symptoms.models import SymptomCheckHistory
        from health_info.models import HealthArticle

        total_users = User.objects.count()
        patients_count = User.objects.filter(role='patient').count()
        providers_count = User.objects.filter(role='provider').count()

        total_facilities = HealthcareFacility.objects.count()
        verified_facilities = HealthcareFacility.objects.filter(verified=True).count()
        pending_facilities = HealthcareFacility.objects.filter(verified=False).count()

        total_symptom_checks = SymptomCheckHistory.objects.count()
        total_articles = HealthArticle.objects.count()

        recent_users = UserListSerializer(User.objects.all().order_by('-date_joined')[:5], many=True).data

        from facilities.serializers import HealthcareFacilitySerializer
        pending_list = HealthcareFacilitySerializer(
            HealthcareFacility.objects.filter(verified=False).order_by('-created_at')[:10],
            many=True,
            context={'request': request}
        ).data

        return Response({
            "total_users": total_users,
            "patients_count": patients_count,
            "providers_count": providers_count,
            "total_facilities": total_facilities,
            "verified_facilities": verified_facilities,
            "pending_facilities": pending_facilities,
            "total_symptom_checks": total_symptom_checks,
            "total_articles": total_articles,
            "recent_users": recent_users,
            "pending_facilities_list": pending_list,
        })

