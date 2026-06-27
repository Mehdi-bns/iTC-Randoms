from rest_framework import permissions, status, viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .models import Complaint
from .serializers import ComplaintSerializer


class ComplaintPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        if request.user.is_staff:
            return request.method in permissions.SAFE_METHODS or request.method in ('PUT', 'PATCH')

        return request.method in permissions.SAFE_METHODS or request.method == 'POST'

    def has_object_permission(self, request, view, obj):
        if request.user.is_staff:
            return True

        return request.method in permissions.SAFE_METHODS and obj.citizen_id == request.user.id


class ComplaintViewSet(viewsets.ModelViewSet):
    queryset = Complaint.objects.all()
    serializer_class = ComplaintSerializer
    permission_classes = (ComplaintPermission,)
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_queryset(self):
        queryset = Complaint.objects.select_related('citizen').prefetch_related('evidence_files')
        if self.request.user.is_staff:
            return queryset
        return queryset.filter(citizen=self.request.user)

    def perform_create(self, serializer):
        serializer.save(
            citizen=self.request.user,
            status=Complaint.STATUS_SUBMITTED,
        )

    def update(self, request, *args, **kwargs):
        if request.user.is_staff:
            disallowed_fields = set(request.data.keys()) - {'status'}
            if disallowed_fields:
                return Response(
                    {'detail': 'Admins can update only the complaint status.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            kwargs['partial'] = True

        return super().update(request, *args, **kwargs)
