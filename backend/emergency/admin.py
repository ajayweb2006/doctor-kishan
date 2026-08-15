from django.contrib import admin
from .models import EmergencyContact

@admin.register(EmergencyContact)
class EmergencyContactAdmin(admin.ModelAdmin):
    list_display = ('title', 'number', 'category', 'district', 'active')
    list_filter = ('category', 'active', 'district', 'state')
    search_fields = ('title', 'number', 'district', 'description')
