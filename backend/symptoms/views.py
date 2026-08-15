from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Symptom, HealthGuidance, SymptomCheckHistory
from .serializers import (
    SymptomSerializer,
    HealthGuidanceSerializer,
    SymptomCheckRequestSerializer,
    SymptomCheckHistorySerializer
)
from .evaluator import evaluate_symptoms

class SymptomListView(generics.ListAPIView):
    queryset = Symptom.objects.all()
    serializer_class = SymptomSerializer
    permission_classes = (permissions.AllowAny,)

class SymptomCheckEvaluateView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = SymptomCheckRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        symptoms_selected = serializer.validated_data['symptoms']
        followup_data = {
            'age_group': serializer.validated_data.get('age_group', 'adult'),
            'duration': serializer.validated_data.get('duration', '1_3_days'),
            'severity': serializer.validated_data.get('severity', 'moderate'),
            'temperature': serializer.validated_data.get('temperature', 'normal'),
            'is_pregnant': serializer.validated_data.get('is_pregnant', False),
        }

        result = evaluate_symptoms(symptoms_selected, followup_data)

        # If user is authenticated, save history automatically
        history_record = None
        if request.user and request.user.is_authenticated:
            history_record = SymptomCheckHistory.objects.create(
                user=request.user,
                symptoms_selected=symptoms_selected,
                followup_inputs=followup_data,
                risk_level=result['risk_level'],
                guidance_title=result['title'],
                guidance_summary=result['summary'],
                recommended_action=result['recommended_action']
            )

        response_data = {
            "result": result,
            "symptoms_checked": symptoms_selected,
            "saved_history_id": history_record.id if history_record else None
        }
        return Response(response_data, status=status.HTTP_200_OK)

class SymptomCheckHistoryListView(generics.ListAPIView):
    serializer_class = SymptomCheckHistorySerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return SymptomCheckHistory.objects.filter(user=self.request.user)

class SymptomCheckHistoryDeleteView(generics.DestroyAPIView):
    serializer_class = SymptomCheckHistorySerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return SymptomCheckHistory.objects.filter(user=self.request.user)
