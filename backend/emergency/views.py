from rest_framework import generics, permissions
from .models import EmergencyContact
from .serializers import EmergencyContactSerializer

class EmergencyContactListView(generics.ListAPIView):
    serializer_class = EmergencyContactSerializer
    permission_classes = (permissions.AllowAny,)

    def get_queryset(self):
        queryset = EmergencyContact.objects.filter(active=True)
        district = self.request.query_params.get('district', None)
        category = self.request.query_params.get('category', None)

        if district:
            queryset = queryset.filter(district__icontains=district)
        if category:
            queryset = queryset.filter(category=category)

        return queryset
