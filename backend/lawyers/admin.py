from django.contrib import admin
from .models import Lawyer

@admin.register(Lawyer)
class LawyerAdmin(admin.ModelAdmin):
    list_display = ('user', 'profession', 'specialty', 'verification_status', 'verification_score')
    list_filter = ('verification_status', 'profession')
    search_fields = ('user__username', 'profession', 'specialty')
