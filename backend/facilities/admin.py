from django.contrib import admin
from .models import HealthcareFacility

@admin.register(HealthcareFacility)
class HealthcareFacilityAdmin(admin.ModelAdmin):
    list_display = ('name', 'facility_type', 'district', 'pincode', 'phone', 'emergency_available', 'verified', 'provider')
    list_filter = ('facility_type', 'verified', 'emergency_available', 'district', 'state')
    search_fields = ('name', 'village', 'town', 'district', 'pincode', 'services')
    actions = ['approve_facilities', 'unapprove_facilities']

    def approve_facilities(self, request, queryset):
        queryset.update(verified=True)
    approve_facilities.short_description = "Mark selected facilities as Verified"

    def unapprove_facilities(self, request, queryset):
        queryset.update(verified=False)
    unapprove_facilities.short_description = "Unmark selected facilities verification"
