from rest_framework import serializers
from .models import Lawyer

class LawyerSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    
    class Meta:
        model = Lawyer
        fields = '__all__'
        read_only_fields = ('verification_status', 'verification_score', 'verification_report', 'full_name')
