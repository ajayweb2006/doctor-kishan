from django.urls import path
from .views import HealthArticleListView, HealthArticleDetailView

urlpatterns = [
    path('', HealthArticleListView.as_view(), name='health_articles_list'),
    path('<int:pk>/', HealthArticleDetailView.as_view(), name='health_article_detail'),
]
