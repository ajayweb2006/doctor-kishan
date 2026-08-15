from rest_framework import generics, permissions
from django.db.models import Q
from .models import HealthArticle
from .serializers import HealthArticleSerializer

class HealthArticleListView(generics.ListAPIView):
    serializer_class = HealthArticleSerializer
    permission_classes = (permissions.AllowAny,)

    def get_queryset(self):
        queryset = HealthArticle.objects.all()
        category = self.request.query_params.get('category', None)
        search = self.request.query_params.get('search', None)

        if category and category != 'all':
            queryset = queryset.filter(category=category)
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(summary__icontains=search) |
                Q(content__icontains=search)
            )

        return queryset

class HealthArticleDetailView(generics.RetrieveAPIView):
    queryset = HealthArticle.objects.all()
    serializer_class = HealthArticleSerializer
    permission_classes = (permissions.AllowAny,)
