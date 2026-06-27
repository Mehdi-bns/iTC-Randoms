# Generated for the e-prosecution complaint form upgrade.

import django.core.validators
import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


def map_old_statuses(apps, schema_editor):
    Complaint = apps.get_model('complaints', 'Complaint')
    status_map = {
        'submitted': 'soumise',
        'under_review': 'en_cours_etude',
        'resolved': 'classee',
        'dismissed': 'classee',
    }
    for old_status, new_status in status_map.items():
        Complaint.objects.filter(status=old_status).update(status=new_status)


def mark_legacy_complaints_against_unknown(apps, schema_editor):
    Complaint = apps.get_model('complaints', 'Complaint')
    Complaint.objects.update(against_unknown=True)


def reverse_statuses(apps, schema_editor):
    Complaint = apps.get_model('complaints', 'Complaint')
    status_map = {
        'soumise': 'submitted',
        'en_cours_etude': 'under_review',
        'classee': 'resolved',
        'transmise_instruction': 'under_review',
        'brouillon': 'submitted',
    }
    for old_status, new_status in status_map.items():
        Complaint.objects.filter(status=old_status).update(status=new_status)


class Migration(migrations.Migration):

    dependencies = [
        ('complaints', '0001_initial'),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.RenameField(
            model_name='complaint',
            old_name='title',
            new_name='subject',
        ),
        migrations.RenameField(
            model_name='complaint',
            old_name='description',
            new_name='detailed_facts',
        ),
        migrations.RemoveField(
            model_name='complaint',
            name='attachment',
        ),
        migrations.RemoveField(
            model_name='complaint',
            name='lawyer',
        ),
        migrations.AddField(
            model_name='complaint',
            name='nin',
            field=models.CharField(
                default='000000000000000000',
                max_length=18,
                validators=[
                    django.core.validators.RegexValidator(
                        message='NIN must contain exactly 18 digits.',
                        regex='^\\d{18}$',
                    )
                ],
            ),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='phone_number',
            field=models.CharField(default='', max_length=30),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='address',
            field=models.TextField(default=''),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='against_unknown',
            field=models.BooleanField(default=False),
        ),
        migrations.AddField(
            model_name='complaint',
            name='accused_first_name',
            field=models.CharField(blank=True, max_length=150, null=True),
        ),
        migrations.AddField(
            model_name='complaint',
            name='accused_last_name',
            field=models.CharField(blank=True, max_length=150, null=True),
        ),
        migrations.AddField(
            model_name='complaint',
            name='accused_address',
            field=models.TextField(blank=True, null=True),
        ),
        migrations.AddField(
            model_name='complaint',
            name='jurisdiction_wilaya',
            field=models.CharField(
                choices=[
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
                    ('28-M\'Sila', '28-M\'Sila'),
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
                    ('57-El M\'Ghair', '57-El M\'Ghair'),
                    ('58-El Meniaa', '58-El Meniaa'),
                ],
                default='16-Alger',
                max_length=50,
            ),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='jurisdiction_tribunal',
            field=models.CharField(default='', max_length=255),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='incident_date',
            field=models.DateField(default='2026-06-26'),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name='complaint',
            name='identity_document',
            field=models.FileField(default='', upload_to='complaints/id_docs/'),
            preserve_default=False,
        ),
        migrations.RunPython(mark_legacy_complaints_against_unknown, migrations.RunPython.noop),
        migrations.RunPython(map_old_statuses, reverse_statuses),
        migrations.AlterField(
            model_name='complaint',
            name='status',
            field=models.CharField(
                choices=[
                    ('brouillon', 'Brouillon'),
                    ('soumise', 'Soumise'),
                    ('en_cours_etude', 'En cours d\'etude'),
                    ('classee', 'Classee'),
                    ('transmise_instruction', 'Transmise a l\'instruction'),
                ],
                default='soumise',
                max_length=30,
            ),
        ),
        migrations.CreateModel(
            name='ComplaintEvidence',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('file', models.FileField(upload_to='complaints/evidence/')),
                ('uploaded_at', models.DateTimeField(auto_now_add=True)),
                (
                    'complaint',
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name='evidence_files',
                        to='complaints.complaint',
                    ),
                ),
            ],
        ),
    ]
