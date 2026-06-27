from django.db import models
from django.conf import settings

class Lawyer(models.Model):
    VERIFICATION_STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('verified', 'Verified'),
        ('rejected', 'Rejected'),
        ('manual_review', 'Manual Review Required'),
    )

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lawyer_profile')
    profession = models.CharField(max_length=100)
    specialty = models.CharField(max_length=100)
    
    certificate_file = models.FileField(upload_to='lawyers/certificates/')
    profile_photo = models.ImageField(upload_to='lawyers/profiles/')
    
    verification_status = models.CharField(max_length=20, choices=VERIFICATION_STATUS_CHOICES, default='pending')
    verification_score = models.FloatField(null=True, blank=True)
    verification_report = models.JSONField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.get_full_name() or self.user.username} - {self.profession}"
