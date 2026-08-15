from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q
from .models import HealthcareFacility
from .serializers import HealthcareFacilitySerializer, HealthcareFacilityCreateSerializer
from users.permissions import IsHealthcareProvider, IsAdminUserRole

class FacilityListView(generics.ListAPIView):
    serializer_class = HealthcareFacilitySerializer
    permission_classes = (permissions.AllowAny,)

    def get_queryset(self):
        queryset = HealthcareFacility.objects.filter(verified=True)
        
        search_query = self.request.query_params.get('search', None)
        facility_type = self.request.query_params.get('type', None)
        district = self.request.query_params.get('district', None)
        pincode = self.request.query_params.get('pincode', None)
        emergency_only = self.request.query_params.get('emergency', None)

        if search_query:
            queryset = queryset.filter(
                Q(name__icontains=search_query) |
                Q(village__icontains=search_query) |
                Q(town__icontains=search_query) |
                Q(district__icontains=search_query) |
                Q(pincode__icontains=search_query) |
                Q(services__icontains=search_query)
            )
        
        if facility_type and facility_type != 'all':
            if facility_type in ['hospital', 'hospitals']:
                queryset = queryset.filter(
                    Q(facility_type='hospital') |
                    Q(facility_type='govt_health_center') |
                    Q(facility_type='emergency_center')
                )
            else:
                queryset = queryset.filter(facility_type=facility_type)


        if district:
            queryset = queryset.filter(district__icontains=district)

        if pincode:
            queryset = queryset.filter(pincode__icontains=pincode)

        if emergency_only == 'true':
            queryset = queryset.filter(emergency_available=True)

        return queryset

class FacilityDetailView(generics.RetrieveAPIView):
    queryset = HealthcareFacility.objects.all()
    serializer_class = HealthcareFacilitySerializer
    permission_classes = (permissions.AllowAny,)

class ProviderFacilityManageView(APIView):
    permission_classes = (IsHealthcareProvider,)

    def get(self, request):
        facilities = HealthcareFacility.objects.filter(provider=request.user)
        serializer = HealthcareFacilitySerializer(facilities, many=True, context={'request': request})
        return Response(serializer.data)

    def post(self, request):
        serializer = HealthcareFacilityCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        facility = serializer.save(provider=request.user, verified=False)
        return Response({
            "message": "Facility profile created successfully. It will be visible after admin verification.",
            "facility": HealthcareFacilitySerializer(facility, context={'request': request}).data
        }, status=status.HTTP_201_CREATED)

class ProviderFacilityDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = HealthcareFacilityCreateSerializer
    permission_classes = (IsHealthcareProvider,)

    def get_queryset(self):
        if self.request.user.role in ['admin', 'superuser'] or self.request.user.is_staff:
            return HealthcareFacility.objects.all()
        return HealthcareFacility.objects.filter(provider=self.request.user)

class AdminVerifyFacilityView(APIView):
    permission_classes = (IsAdminUserRole,)

    def post(self, request, pk):
        try:
            facility = HealthcareFacility.objects.get(pk=pk)
            verified_status = request.data.get('verified', True)
            facility.verified = verified_status
            facility.save()
            return Response({
                "message": f"Facility '{facility.name}' verified status updated to {verified_status}.",
                "facility": HealthcareFacilitySerializer(facility).data
            })
        except HealthcareFacility.DoesNotExist:
            return Response({"error": "Facility not found."}, status=status.HTTP_404_NOT_FOUND)
