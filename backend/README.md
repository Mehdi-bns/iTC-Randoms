# Legal Assistant and Verification Backend

This is the Django backend serving the Algerian Legal Assistant and the Lawyer Verification Pipeline.

## Architecture

We integrated two standalone systems into this backend:
1. **`verification_engine`**: Nested directly inside `backend/verification_engine`. This acts as a standard Python module.
2. **`legal_rag`**: Moved to `backend/chatbot/rag`. Its internal imports were updated to fit the Django app structure.

## Important Notes

> **Warning for `/verify` endpoint**
> The `/api/lawyers/{id}/verify/` endpoint currently runs the verification pipeline synchronously. In testing, this pipeline can take 60–300+ seconds depending on live audio/video steps. 
> 
> If deploying behind a reverse proxy like Nginx or an application server like Gunicorn, **you must raise the timeout limits** significantly, or this request will drop.
> 
> **Future scalability**: The function `lawyers.verification.run_verification` is designed to be easily moved to a task queue (like Celery or Django-Q) by changing the view to call `.delay(lawyer.id)` once you are ready to set up a worker process.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` and fill in your API keys (e.g. `NVIDIA_API_KEY`, `OPENROUTER_API_KEY`).

3. **Database Migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Run Server**
   ```bash
   python manage.py runserver
   ```
