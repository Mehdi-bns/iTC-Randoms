// Central API client for the Django backend.
//
// In dev, requests go to a relative path (e.g. "/api/...") and Vite proxies them
// to the Django server (see vite.config.ts). In production, set VITE_API_BASE_URL
// to the backend origin (e.g. "https://api.example.com").
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

export class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      // Don't set Content-Type for FormData; the browser adds the boundary.
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers ?? {}),
    },
  });

  const contentType = res.headers.get('content-type') ?? '';
  const payload = contentType.includes('application/json')
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    const message =
      (payload && typeof payload === 'object' && 'detail' in payload
        ? String((payload as Record<string, unknown>).detail)
        : null) ?? `Request failed (${res.status})`;
    throw new ApiError(message, res.status, payload);
  }

  return payload as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
    }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
    }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};

// ---- Typed endpoint helpers ----------------------------------------------

export interface ChatSource {
  [key: string]: unknown;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
  conversation_id: number;
}

export function sendChatMessage(query: string, conversationId?: number) {
  return api.post<ChatResponse>('/api/chatbot/chat/', {
    query,
    conversation_id: conversationId,
  });
}

export interface Lawyer {
  id: number;
  full_name: string;
  profession: string;
  specialty: string;
  verification_status: 'pending' | 'verified' | 'rejected' | 'manual_review';
  verification_score: number | null;
  profile_photo: string | null;
}

export function fetchLawyers() {
  return api.get<Lawyer[]>('/api/lawyers/');
}

export interface Article {
  id: number;
  code_name: string;
  article_number: string;
  text_content: string;
  source_pdf_reference: string;
}

export function fetchArticles() {
  return api.get<Article[]>('/api/constitution/articles/');
}

export interface LegalDocument {
  slug: string;
  title_fr: string;
  title_ar: string;
  category: string;
  pdf_url: string;
}

export function fetchLegalDocuments() {
  return api.get<LegalDocument[]>('/api/constitution/documents/');
}
