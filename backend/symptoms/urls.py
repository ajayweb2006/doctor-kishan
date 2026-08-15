from django.urls import path
from .views import (
    SymptomListView,
    SymptomCheckEvaluateView,
    SymptomCheckHistoryListView,
    SymptomCheckHistoryDeleteView
)

urlpatterns = [
    path('', SymptomListView.as_view(), name='symptom_list'),
    path('evaluate/', SymptomCheckEvaluateView.as_view(), name='symptom_evaluate'),
    path('history/', SymptomCheckHistoryListView.as_view(), name='symptom_history'),
    path('history/<int:pk>/', SymptomCheckHistoryDeleteView.as_view(), name='symptom_history_delete'),
]
