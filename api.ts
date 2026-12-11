import type {
  AnalysisHistoryItem,
  AnalysisResult,
  AuthResponse,
  PdfExtractionResponse,
  UserProfile,
} from '../types';

// Generate an ephemeral guest session ID in memory (or reuse in current tab) for unauthenticated history
let guestSessionId = '';
function getGuestSessionId(): string {
  if (!guestSessionId) {
    const randomPart = Math.random().toString(36).slice(2, 10);
    const timePart = Date.now().toString(36);
    guestSessionId = `guest_${timePart}_${randomPart}`;
  }
  return guestSessionId;
}

function buildHeaders(authToken: string | null, extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'X-Guest-Session': getGuestSessionId(),
    ...extra,
  };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  return headers;
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = typeof data?.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

export async function registerUser(params: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function loginUser(params: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function fetchCurrentUser(authToken: string): Promise<{ user: UserProfile }> {
  const res = await fetch('/api/auth/me', {
    headers: buildHeaders(authToken),
  });
  return parseJsonOrThrow<{ user: UserProfile }>(res);
}

export async function extractResumePdf(
  file: File,
  authToken: string | null
): Promise<PdfExtractionResponse> {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch('/api/extract-pdf', {
    method: 'POST',
    headers: buildHeaders(authToken),
    body: formData,
  });
  return parseJsonOrThrow<PdfExtractionResponse>(res);
}

export async function analyzeResume(
  params: {
    resumeFilename: string;
    resumeText: string;
    jobRole: string;
    jobDescription: string;
  },
  authToken: string | null
): Promise<AnalysisResult> {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: buildHeaders(authToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(params),
  });
  return parseJsonOrThrow<AnalysisResult>(res);
}

export async function fetchAnalysisHistory(
  authToken: string | null
): Promise<{ items: AnalysisHistoryItem[] }> {
  const res = await fetch('/api/analyses', {
    headers: buildHeaders(authToken),
  });
  return parseJsonOrThrow<{ items: AnalysisHistoryItem[] }>(res);
}

export async function deleteAnalysisRecord(
  id: number,
  authToken: string | null
): Promise<{ deleted: boolean }> {
  const res = await fetch(`/api/analyses/${id}`, {
    method: 'DELETE',
    headers: buildHeaders(authToken),
  });
  return parseJsonOrThrow<{ deleted: boolean }>(res);
}
