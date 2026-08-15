from django.contrib import admin
from .models import Symptom, HealthGuidance, SymptomGuidanceMapping, SymptomCheckHistory

@admin.register(Symptom)
class SymptomAdmin(admin.ModelAdmin):
    list_display = ('name', 'name_kn', 'name_hi', 'category', 'severity_level')
    list_filter = ('category', 'severity_level')
    search_fields = ('name', 'name_kn', 'name_hi', 'description')

@admin.register(HealthGuidance)
class HealthGuidanceAdmin(admin.ModelAdmin):
    list_display = ('title', 'recommended_action')
    list_filter = ('recommended_action',)
    search_fields = ('title', 'description', 'warning_signs')

@admin.register(SymptomCheckHistory)
class SymptomCheckHistoryAdmin(admin.ModelAdmin):
    list_display = ('user', 'risk_level', 'guidance_title', 'created_at')
    list_filter = ('risk_level', 'created_at')
    search_fields = ('user__username', 'guidance_title', 'guidance_summary')
