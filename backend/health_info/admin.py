from django.contrib import admin
from .models import HealthArticle

@admin.register(HealthArticle)
class HealthArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'created_at')
    list_filter = ('category', 'created_at')
    search_fields = ('title', 'summary', 'content')
