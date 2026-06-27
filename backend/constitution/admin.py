from django.contrib import admin
from .models import Article

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('code_name', 'article_number', 'source_pdf_reference')
    list_filter = ('code_name',)
    search_fields = ('article_number', 'text_content')
