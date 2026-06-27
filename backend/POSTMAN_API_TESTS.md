# Postman API Test Guide

Base URL:

```text
http://127.0.0.1:8000
```

Recommended headers for JSON requests:

```text
Content-Type: application/json
Accept: application/json
```

Run the backend first:

```bash
python manage.py runserver
```

Create users from Django Admin or shell before testing APIs that need a `user` or `citizen` id. This project does not currently expose register/login API endpoints.

```bash
python manage.py createsuperuser
```

## API Summary

| Method | URL | Body type | Purpose |
| --- | --- | --- | --- |
| GET | `/api/lawyers/lawyers/` | none | List lawyers |
| POST | `/api/lawyers/lawyers/` | form-data | Create lawyer profile |
| GET | `/api/lawyers/lawyers/{id}/` | none | Get lawyer detail |
| PUT | `/api/lawyers/lawyers/{id}/` | form-data | Replace lawyer profile |
| PATCH | `/api/lawyers/lawyers/{id}/` | form-data | Partially update lawyer profile |
| DELETE | `/api/lawyers/lawyers/{id}/` | none | Delete lawyer profile |
| POST | `/api/lawyers/lawyers/{id}/verify/` | none | Run lawyer verification |
| POST | `/api/chatbot/chat/` | JSON | Ask chatbot |
| GET | `/api/constitution/articles/` | none | List legal articles |
| GET | `/api/constitution/articles/{id}/` | none | Get legal article detail |
| GET | `/api/complaints/complaints/` | none | List complaints |
| POST | `/api/complaints/complaints/` | multipart/form-data | Create e-prosecution complaint |
| GET | `/api/complaints/complaints/{id}/` | none | Get complaint detail |
| PUT | `/api/complaints/complaints/{id}/` | JSON or form-data | Admin status update |
| PATCH | `/api/complaints/complaints/{id}/` | JSON or form-data | Admin status update |

## Lawyers API

### List Lawyers

```http
GET /api/lawyers/lawyers/
```

No body.

### Create Lawyer

```http
POST /api/lawyers/lawyers/
```

Use `Body -> form-data` in Postman because `certificate_file` and `profile_photo` are file uploads.

| Key | Type | Example |
| --- | --- | --- |
| `user` | Text | `2` |
| `profession` | Text | `Lawyer` |
| `specialty` | Text | `Family Law` |
| `certificate_file` | File | select a PDF/image certificate |
| `profile_photo` | File | select a profile image |

Read-only response fields:

```json
{
  "verification_status": "pending",
  "verification_score": null,
  "verification_report": null
}
```

### Get Lawyer Detail

```http
GET /api/lawyers/lawyers/1/
```

No body.

### Replace Lawyer

```http
PUT /api/lawyers/lawyers/1/
```

Use `Body -> form-data`.

| Key | Type | Example |
| --- | --- | --- |
| `user` | Text | `2` |
| `profession` | Text | `Lawyer` |
| `specialty` | Text | `Commercial Law` |
| `certificate_file` | File | select a certificate file |
| `profile_photo` | File | select a profile image |

### Partially Update Lawyer

```http
PATCH /api/lawyers/lawyers/1/
```

Use `Body -> form-data`.

| Key | Type | Example |
| --- | --- | --- |
| `specialty` | Text | `Civil Law` |

### Delete Lawyer

```http
DELETE /api/lawyers/lawyers/1/
```

No body.

### Verify Lawyer

```http
POST /api/lawyers/lawyers/1/verify/
```

No body.

Note: this endpoint runs the verification pipeline synchronously and can take 60-300+ seconds.

Success response example:

```json
{
  "message": "Verification complete",
  "report": {
    "status": "verified",
    "score": 0.91
  }
}
```

Error response example:

```json
{
  "error": "Verification failed message"
}
```

## Chatbot API

### Ask Chatbot

```http
POST /api/chatbot/chat/
```

JSON body for a new conversation:

```json
{
  "query": "What does Algerian family law say about marriage contracts?"
}
```

JSON body to continue an existing conversation:

```json
{
  "query": "Can you explain that in simpler terms?",
  "conversation_id": 1
}
```

Success response example:

```json
{
  "answer": "The legal answer returned by the RAG pipeline.",
  "sources": [],
  "conversation_id": 1
}
```

Error response example:

```json
{
  "error": "No query provided"
}
```

## Constitution API

This API is read-only.

### List Articles

```http
GET /api/constitution/articles/
```

No body.

Response item example:

```json
{
  "id": 1,
  "code_name": "Constitution",
  "article_number": "1",
  "text_content": "Article text here.",
  "source_pdf_reference": "constitution/pdfs/Constitution/file.pdf"
}
```

### Get Article Detail

```http
GET /api/constitution/articles/1/
```

No body.

## Complaints API

The complaints API mirrors the Algerian Ministry of Justice e-prosecution complaint form. Users must be authenticated. Citizens can list, retrieve, and create only their own complaints. Staff/admin users can list all complaints and update the `status` field only.

### List Complaints

```http
GET /api/complaints/complaints/
```

No body.

### Create Complaint

```http
POST /api/complaints/complaints/
```

Use `Body -> form-data` in Postman because `identity_document` is required and `evidence_files` supports multiple uploaded files.

| Key | Type | Example |
| --- | --- | --- |
| `nin` | Text | `123456789012345678` |
| `phone_number` | Text | `0555123456` |
| `address` | Text | `Rue Didouche Mourad, Alger` |
| `against_unknown` | Text | `false` |
| `accused_first_name` | Text | `Karim` |
| `accused_last_name` | Text | `Benali` |
| `accused_address` | Text | `Oran, Algeria` |
| `jurisdiction_wilaya` | Text | `16-Alger` |
| `jurisdiction_tribunal` | Text | `Tribunal de Sidi M'Hamed` |
| `incident_date` | Text | `2026-06-20` |
| `subject` | Text | `Plainte pour escroquerie` |
| `detailed_facts` | Text | `Description complete des faits et circonstances.` |
| `identity_document` | File | select identity document |
| `evidence_files` | File | select evidence file 1 |
| `evidence_files` | File | select evidence file 2 |

Equivalent curl:

```bash
curl -u citizen_username:citizen_password -X POST http://127.0.0.1:8000/api/complaints/complaints/ \
  -F "nin=123456789012345678" \
  -F "phone_number=0555123456" \
  -F "address=Rue Didouche Mourad, Alger" \
  -F "against_unknown=false" \
  -F "accused_first_name=Karim" \
  -F "accused_last_name=Benali" \
  -F "accused_address=Oran, Algeria" \
  -F "jurisdiction_wilaya=16-Alger" \
  -F "jurisdiction_tribunal=Tribunal de Sidi M'Hamed" \
  -F "incident_date=2026-06-20" \
  -F "subject=Plainte pour escroquerie" \
  -F "detailed_facts=Description complete des faits et circonstances." \
  -F "identity_document=@C:/tmp/id-card.pdf" \
  -F "evidence_files=@C:/tmp/evidence-1.pdf" \
  -F "evidence_files=@C:/tmp/evidence-2.jpg"
```

Example when the complaint is against unknown persons (`Contre X`):

```json
{
  "nin": "123456789012345678",
  "phone_number": "0555123456",
  "address": "Rue Didouche Mourad, Alger",
  "against_unknown": true,
  "accused_address": "",
  "jurisdiction_wilaya": "31-Oran",
  "jurisdiction_tribunal": "Tribunal d'Oran",
  "incident_date": "2026-06-20",
  "subject": "Plainte contre X",
  "detailed_facts": "Description complete des faits et circonstances."
}
```

Allowed `status` values:

```json
[
  "brouillon",
  "soumise",
  "en_cours_etude",
  "classee",
  "transmise_instruction"
]
```

Validation notes:

`nin` must be exactly 18 digits.

If `against_unknown` is `false`, both `accused_first_name` and `accused_last_name` are required.

`citizen` and `status` are assigned by the backend for citizen submissions.

### Get Complaint Detail

```http
GET /api/complaints/complaints/1/
```

No body.

### Admin Status Update

Only staff/admin users can update complaint status. Admins cannot edit the complaint content through this endpoint.

```http
PATCH /api/complaints/complaints/1/
```

```bash
curl -u admin_username:admin_password -X PATCH http://127.0.0.1:8000/api/complaints/complaints/1/ \
  -F "status=en_cours_etude"
```

JSON body:

```json
{
  "status": "en_cours_etude"
}
```

## Common Test Flow

1. Create a superuser:

```bash
python manage.py createsuperuser
```

2. Open Django Admin:

```text
http://127.0.0.1:8000/admin/
```

3. Create at least one normal user with `role = lawyer` and one with `role = citizen`.
4. Use the lawyer user id to create a lawyer profile with `/api/lawyers/lawyers/`.
5. Submit an e-prosecution complaint with `/api/complaints/complaints/` while authenticated as a citizen.
6. Test the chatbot with `/api/chatbot/chat/`.
7. Test legal articles with `/api/constitution/articles/`.
