from django.urls import path
from .views import (
    FacilityListView,
    FacilityDetailView,
    ProviderFacilityManageView,
    ProviderFacilityDetailView,
    AdminVerifyFacilityView
)

urlpatterns = [
    path('', FacilityListView.as_view(), name='facility_list'),
    path('provider/', ProviderFacilityManageView.as_view(), name='provider_facility_manage'),
    path('provider/<int:pk>/', ProviderFacilityDetailView.as_view(), name='provider_facility_detail'),
    path('admin/verify/<int:pk>/', AdminVerifyFacilityView.as_view(), name='admin_verify_facility'),
    path('<int:pk>/', FacilityDetailView.as_view(), name='facility_detail'),
]
