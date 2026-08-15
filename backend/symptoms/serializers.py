from rest_framework import serializers
from .models import Symptom, HealthGuidance, SymptomCheckHistory

class SymptomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Symptom
        fields = ('id', 'name', 'name_kn', 'name_hi', 'description', 'category', 'severity_level', 'icon_name')

class HealthGuidanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = HealthGuidance
        fields = ('id', 'title', 'title_kn', 'title_hi', 'description', 'recommended_action', 'warning_signs', 'disclaimer')

class SymptomCheckRequestSerializer(serializers.Serializer):
    symptoms = serializers.ListField(
        child=serializers.CharField(),
        allow_empty=False,
        help_text="List of symptom names selected"
    )
    age_group = serializers.ChoiceField(
        choices=['infant', 'child', 'adult', 'elderly'],
        default='adult',
        required=False
    )
    duration = serializers.ChoiceField(
        choices=['1_day', '1_3_days', '4_7_days', 'over_1_week'],
        default='1_3_days',
        required=False
    )
    severity = serializers.ChoiceField(
        choices=['mild', 'moderate', 'severe'],
        default='moderate',
        required=False
    )
    temperature = serializers.ChoiceField(
        choices=['normal', 'mild_fever', 'high_fever'],
        default='normal',
        required=False
    )
    is_pregnant = serializers.BooleanField(default=False, required=False)

class SymptomCheckHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SymptomCheckHistory
        fields = (
            'id', 'symptoms_selected', 'followup_inputs', 'risk_level',
            'guidance_title', 'guidance_summary', 'recommended_action', 'created_at'
        )
        read_only_fields = fields
