import { API_URL } from '@/shared/lib/site';

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`API ${status}`);
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include' });
  if (res.status === 401) window.location.replace('/login?from=apps');
  if (!res.ok) throw new ApiError(res.status);
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
