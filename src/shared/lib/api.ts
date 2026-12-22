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

export const DEVELOPER_LOGIN_PATH = '/login?from=apps';
export const STREAMER_LOGIN_PATH = '/login?from=me';

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  loginPath: string | null = DEVELOPER_LOGIN_PATH
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include' });
  if (res.status === 401 && loginPath) window.location.replace(loginPath);
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: unknown } | null;
    throw new ApiError(res.status, typeof body?.message === 'string' ? body.message : undefined);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
