from rest_framework import serializers

from .models import Complaint, ComplaintEvidence


class ComplaintEvidenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ComplaintEvidence
        fields = ('id', 'file', 'uploaded_at')
        read_only_fields = fields


class ComplaintSerializer(serializers.ModelSerializer):
    evidence = ComplaintEvidenceSerializer(
        source='evidence_files',
        many=True,
        read_only=True,
    )
    evidence_files = serializers.ListField(
        child=serializers.FileField(),
        write_only=True,
        required=False,
        allow_empty=True,
    )

    class Meta:
        model = Complaint
        fields = (
            'id',
            'citizen',
            'nin',
            'phone_number',
            'address',
            'against_unknown',
            'accused_first_name',
            'accused_last_name',
            'accused_address',
            'jurisdiction_wilaya',
            'jurisdiction_tribunal',
            'incident_date',
            'subject',
            'detailed_facts',
            'status',
            'identity_document',
            'evidence',
            'evidence_files',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('id', 'citizen', 'evidence', 'created_at', 'updated_at')

    def validate_nin(self, value):
        if not value.isdigit() or len(value) != 18:
            raise serializers.ValidationError('NIN must contain exactly 18 digits.')
        return value

    def validate(self, attrs):
        instance = self.instance
        against_unknown = attrs.get(
            'against_unknown',
            instance.against_unknown if instance else False,
        )
        accused_first_name = attrs.get(
            'accused_first_name',
            instance.accused_first_name if instance else None,
        )
        accused_last_name = attrs.get(
            'accused_last_name',
            instance.accused_last_name if instance else None,
        )

        if not against_unknown and (not accused_first_name or not accused_last_name):
            raise serializers.ValidationError({
                'accused_first_name': 'This field is required unless the complaint is against unknown persons.',
                'accused_last_name': 'This field is required unless the complaint is against unknown persons.',
            })

        return attrs

    def create(self, validated_data):
        evidence_files = validated_data.pop('evidence_files', [])
        complaint = Complaint.objects.create(**validated_data)
        self._create_evidence_files(complaint, evidence_files)
        return complaint

    def update(self, instance, validated_data):
        evidence_files = validated_data.pop('evidence_files', [])
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        self._create_evidence_files(instance, evidence_files)
        return instance

    def _create_evidence_files(self, complaint, evidence_files):
        for evidence_file in evidence_files:
            ComplaintEvidence.objects.create(
                complaint=complaint,
                file=evidence_file,
            )
