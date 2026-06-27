from django.contrib import admin

from .models import Complaint, ComplaintEvidence


class ComplaintEvidenceInline(admin.TabularInline):
    model = ComplaintEvidence
    extra = 0
    readonly_fields = ('uploaded_at',)


@admin.register(Complaint)
class ComplaintAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'citizen',
        'subject',
        'jurisdiction_wilaya',
        'status',
        'created_at',
    )
    list_filter = ('status', 'jurisdiction_wilaya', 'created_at')
    search_fields = (
        'subject',
        'detailed_facts',
        'nin',
        'citizen__username',
        'accused_first_name',
        'accused_last_name',
    )
    inlines = (ComplaintEvidenceInline,)


@admin.register(ComplaintEvidence)
class ComplaintEvidenceAdmin(admin.ModelAdmin):
    list_display = ('id', 'complaint', 'file', 'uploaded_at')
    list_filter = ('uploaded_at',)
