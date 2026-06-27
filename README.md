# NCS — AI Legal Assistant for Algeria

A full-stack legal assistant for Algerian law: a React frontend and a Django REST backend
with a Retrieval-Augmented-Generation (RAG) chatbot, lawyer directory, constitution/legal-code
browser, and complaint filing.

## Structure

- **`Front-NCS/`** — React 19 + Vite + TypeScript + Tailwind, i18next (FR/AR with RTL).
- **`backend/`** — Django 5 + Django REST Framework. Apps: `authentication`, `lawyers`,
  `chatbot` (RAG over a FAISS vector store), `constitution` (legal codes + PDF serving),
  `complaints`, plus a `verification_engine` (OCR / biometrics / interview).

## API endpoints

| Endpoint | Purpose |
|---|---|
| `POST /api/chatbot/chat/` | Ask the legal RAG chatbot (`{query, conversation_id?}`) |
| `GET /api/lawyers/` | Lawyer directory |
| `GET /api/constitution/documents/` | List legal codes |
| `GET /api/constitution/documents/<slug>/pdf/` | Stream a legal-code PDF |
| `GET /api/constitution/articles/` | Legal articles |
| `GET/POST /api/complaints/complaints/` | Complaints (auth required) |

## Running locally

### Backend (Python 3.11)
```bash
cd backend
python -m venv venv
venv\Scripts\pip install -r requirements.txt   # Windows
python manage.py migrate
python manage.py runserver        # http://127.0.0.1:8000
```

### Chatbot LLM (local Ollama)
```bash
ollama serve
ollama pull llama3.2:1b
```
The first chatbot query also downloads the embedding model `BAAI/bge-base-en-v1.5`.

### Frontend
```bash
cd Front-NCS
npm install
npm run dev                       # http://localhost:5173 (proxies /api to :8000)
```

## Notes

- Large model weights (`*.onnx`, kokoro voices) are **not** committed — they are
  re-downloadable and exceed GitHub's file-size limit.
- `backend/requirements.txt` pins `httpx==0.27.2` (required for `openai==1.50.0`).
- The frontend dev proxy targets `127.0.0.1:8000` (IPv4) to match Django's dev server.
