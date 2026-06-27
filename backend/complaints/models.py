from django.conf import settings
from django.core.validators import RegexValidator
from django.db import models


class Complaint(models.Model):
    STATUS_DRAFT = 'brouillon'
    STATUS_SUBMITTED = 'soumise'
    STATUS_UNDER_REVIEW = 'en_cours_etude'
    STATUS_ARCHIVED = 'classee'
    STATUS_SENT_TO_INSTRUCTION = 'transmise_instruction'

    STATUS_CHOICES = (
        (STATUS_DRAFT, 'Brouillon'),
        (STATUS_SUBMITTED, 'Soumise'),
        (STATUS_UNDER_REVIEW, "En cours d'etude"),
        (STATUS_ARCHIVED, 'Classee'),
        (STATUS_SENT_TO_INSTRUCTION, "Transmise a l'instruction"),
    )

    WILAYA_CHOICES = (
        ('01-Adrar', '01-Adrar'),
        ('02-Chlef', '02-Chlef'),
        ('03-Laghouat', '03-Laghouat'),
        ('04-Oum El Bouaghi', '04-Oum El Bouaghi'),
        ('05-Batna', '05-Batna'),
        ('06-Bejaia', '06-Bejaia'),
        ('07-Biskra', '07-Biskra'),
        ('08-Bechar', '08-Bechar'),
        ('09-Blida', '09-Blida'),
        ('10-Bouira', '10-Bouira'),
        ('11-Tamanrasset', '11-Tamanrasset'),
        ('12-Tebessa', '12-Tebessa'),
        ('13-Tlemcen', '13-Tlemcen'),
        ('14-Tiaret', '14-Tiaret'),
        ('15-Tizi Ouzou', '15-Tizi Ouzou'),
        ('16-Alger', '16-Alger'),
        ('17-Djelfa', '17-Djelfa'),
        ('18-Jijel', '18-Jijel'),
        ('19-Setif', '19-Setif'),
        ('20-Saida', '20-Saida'),
        ('21-Skikda', '21-Skikda'),
        ('22-Sidi Bel Abbes', '22-Sidi Bel Abbes'),
        ('23-Annaba', '23-Annaba'),
        ('24-Guelma', '24-Guelma'),
        ('25-Constantine', '25-Constantine'),
        ('26-Medea', '26-Medea'),
        ('27-Mostaganem', '27-Mostaganem'),
        ("28-M'Sila", "28-M'Sila"),
        ('29-Mascara', '29-Mascara'),
        ('30-Ouargla', '30-Ouargla'),
        ('31-Oran', '31-Oran'),
        ('32-El Bayadh', '32-El Bayadh'),
        ('33-Illizi', '33-Illizi'),
        ('34-Bordj Bou Arreridj', '34-Bordj Bou Arreridj'),
        ('35-Boumerdes', '35-Boumerdes'),
        ('36-El Tarf', '36-El Tarf'),
        ('37-Tindouf', '37-Tindouf'),
        ('38-Tissemsilt', '38-Tissemsilt'),
        ('39-El Oued', '39-El Oued'),
        ('40-Khenchela', '40-Khenchela'),
        ('41-Souk Ahras', '41-Souk Ahras'),
        ('42-Tipaza', '42-Tipaza'),
        ('43-Mila', '43-Mila'),
        ('44-Ain Defla', '44-Ain Defla'),
        ('45-Naama', '45-Naama'),
        ('46-Ain Temouchent', '46-Ain Temouchent'),
        ('47-Ghardaia', '47-Ghardaia'),
        ('48-Relizane', '48-Relizane'),
        ('49-Timimoun', '49-Timimoun'),
        ('50-Bordj Badji Mokhtar', '50-Bordj Badji Mokhtar'),
        ('51-Ouled Djellal', '51-Ouled Djellal'),
        ('52-Beni Abbes', '52-Beni Abbes'),
        ('53-In Salah', '53-In Salah'),
        ('54-In Guezzam', '54-In Guezzam'),
        ('55-Touggourt', '55-Touggourt'),
        ('56-Djanet', '56-Djanet'),
        ("57-El M'Ghair", "57-El M'Ghair"),
        ('58-El Meniaa', '58-El Meniaa'),
    )

    citizen = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='filed_complaints',
    )
    nin = models.CharField(
        max_length=18,
        validators=[
            RegexValidator(
                regex=r'^\d{18}$',
                message='NIN must contain exactly 18 digits.',
            )
        ],
    )
    phone_number = models.CharField(max_length=30)
    address = models.TextField()

    against_unknown = models.BooleanField(default=False)
    accused_first_name = models.CharField(max_length=150, null=True, blank=True)
    accused_last_name = models.CharField(max_length=150, null=True, blank=True)
    accused_address = models.TextField(null=True, blank=True)

    jurisdiction_wilaya = models.CharField(max_length=50, choices=WILAYA_CHOICES)
    jurisdiction_tribunal = models.CharField(max_length=255)
    incident_date = models.DateField()
    subject = models.CharField(max_length=255)
    detailed_facts = models.TextField()
    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default=STATUS_SUBMITTED,
    )

    identity_document = models.FileField(upload_to='complaints/id_docs/')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Complaint {self.id} by {self.citizen.username}"


class ComplaintEvidence(models.Model):
    complaint = models.ForeignKey(
        Complaint,
        on_delete=models.CASCADE,
        related_name='evidence_files',
    )
    file = models.FileField(upload_to='complaints/evidence/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Evidence {self.id} for complaint {self.complaint_id}"
