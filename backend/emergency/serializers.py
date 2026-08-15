from rest_framework import serializers
from .models import EmergencyContact

class EmergencyContactSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = EmergencyContact
        fields = ('id', 'title', 'title_kn', 'title_hi', 'number', 'category', 'category_display', 'description', 'district', 'state', 'active')
