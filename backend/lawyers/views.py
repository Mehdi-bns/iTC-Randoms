from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Lawyer
from .serializers import LawyerSerializer
from .verification import run_verification

class LawyerViewSet(viewsets.ModelViewSet):
    queryset = Lawyer.objects.all()
    serializer_class = LawyerSerializer

    # TODO: move to Celery/Django-Q task once concurrent verification volume requires it — see run_verification() in verification.py, designed to be queue-ready.
    @action(detail=True, methods=['post'])
    def verify(self, request, pk=None):
        lawyer = self.get_object()
        result = run_verification(lawyer.id)
        if result['status'] == 'success':
            return Response({'message': 'Verification complete', 'report': result['report']})
        else:
            return Response({'error': result['message']}, status=400)
