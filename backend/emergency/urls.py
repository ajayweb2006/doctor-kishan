from django.urls import path
from .views import EmergencyContactListView

urlpatterns = [
    path('contacts/', EmergencyContactListView.as_view(), name='emergency_contacts'),
]
