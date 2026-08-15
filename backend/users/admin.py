from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'email', 'role', 'district', 'village_town', 'mobile_number', 'is_staff')
    list_filter = ('role', 'is_staff', 'is_superuser', 'preferred_language', 'state')
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Doctor Kishan Extra Info', {'fields': ('role', 'mobile_number', 'village_town', 'district', 'state', 'preferred_language')}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Doctor Kishan Extra Info', {'fields': ('role', 'mobile_number', 'village_town', 'district', 'state', 'preferred_language')}),
    )
