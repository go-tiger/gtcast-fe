import { API_URL } from '@/shared/lib/site';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly serverMessage?: string,
    readonly retryAfter?: number
  ) {
    super(serverMessage ?? `API ${status}`);
  }
}

export const NETWORK_ERROR = '서버에 연결할 수 없어요. 잠시 뒤 다시 시도해 주세요.';

export function errorMessage(error: unknown, fallback = '잠시 뒤 다시 시도해 주세요.'): string {
  if (!(error instanceof ApiError)) return NETWORK_ERROR;
  if (error.status === 429 && error.retryAfter) return `요청이 많아요. ${error.retryAfter}초 뒤 다시 시도해 주세요`;
  if (error.status === 401 || error.status >= 500) return fallback;
  return error.serverMessage ?? fallback;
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
    const message = Array.isArray(body?.message) ? body.message.join(', ') : body?.message;
    const retryAfter = Number(res.headers.get('Retry-After'));
    throw new ApiError(res.status, typeof message === 'string' ? message : undefined, retryAfter || undefined);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
