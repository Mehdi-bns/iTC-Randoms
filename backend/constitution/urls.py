from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ArticleViewSet, document_list, document_pdf

router = DefaultRouter()
router.register(r'articles', ArticleViewSet)

urlpatterns = [
    path('documents/', document_list, name='document-list'),
    path('documents/<slug:slug>/pdf/', document_pdf, name='document-pdf'),
    path('', include(router.urls)),
]
