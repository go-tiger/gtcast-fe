import { API_URL } from '@/shared/lib/site';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message?: string
  ) {
    super(message ?? `API ${status}`);
  }
}

export function jsonBody(method: string, body: unknown): RequestInit {
  return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include' });
  if (res.status === 401) window.location.replace('/login?from=apps');
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: unknown } | null;
    throw new ApiError(res.status, typeof body?.message === 'string' ? body.message : undefined);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
