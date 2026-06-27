from django.urls import path
from .views import ChatbotQueryView

urlpatterns = [
    path('chat/', ChatbotQueryView.as_view(), name='chat'),
]
