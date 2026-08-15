import math
from rest_framework import serializers
from .models import HealthcareFacility

class HealthcareFacilitySerializer(serializers.ModelSerializer):
    facility_type_display = serializers.CharField(source='get_facility_type_display', read_only=True)
    distance_km = serializers.SerializerMethodField()

    class Meta:
        model = HealthcareFacility
        fields = (
            'id', 'name', 'facility_type', 'facility_type_display', 'description',
            'address', 'village', 'town', 'district', 'state', 'pincode',
            'latitude', 'longitude', 'phone', 'emergency_phone',
            'opening_time', 'closing_time', 'emergency_available',
            'services', 'verified', 'provider', 'distance_km', 'created_at'
        )
        read_only_fields = ('id', 'verified', 'provider', 'created_at')

    def get_distance_km(self, obj):
        request = self.context.get('request')
        if not request:
            return None
        user_lat = request.query_params.get('lat') or request.query_params.get('latitude')
        user_lng = request.query_params.get('lng') or request.query_params.get('longitude')
        
        if not user_lat or not user_lng or obj.latitude is None or obj.longitude is None:
            return None

        try:
            lat1, lon1 = float(user_lat), float(user_lng)
            lat2, lon2 = float(obj.latitude), float(obj.longitude)
            
            R = 6371.0 # Radius of the earth in km
            dlat = math.radians(lat2 - lat1)
            dlon = math.radians(lon2 - lon1)
            a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
            c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
            distance = R * c
            return round(distance, 1)
        except (ValueError, TypeError):
            return None

class HealthcareFacilityCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = HealthcareFacility
        fields = (
            'id', 'name', 'facility_type', 'description', 'address',
            'village', 'town', 'district', 'state', 'pincode',
            'latitude', 'longitude', 'phone', 'emergency_phone',
            'opening_time', 'closing_time', 'emergency_available', 'services'
        )
