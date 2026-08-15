from rest_framework import serializers
from .models import HealthArticle

class HealthArticleSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = HealthArticle
        fields = (
            'id', 'title', 'title_kn', 'title_hi', 'category', 'category_display',
            'summary', 'content', 'warning_signs', 'when_to_see_doctor',
            'prevention_tips', 'icon_name', 'created_at'
        )
