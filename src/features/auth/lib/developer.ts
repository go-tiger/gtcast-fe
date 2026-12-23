import { apiFetch } from '@/shared/lib/api';
import { API_URL } from '@/shared/lib/site';

export const DEVELOPER_LOGIN_URL = `${API_URL}/login/developer`;
export const STREAMER_LOGIN_URL = `${API_URL}/login/streamer?platform=chzzk`;

export type Developer = {
  id: string;
  githubLogin: string;
  name: string | null;
  avatarUrl: string | null;
  isAdmin: boolean;
};

export function fetchDeveloper(loginPath?: string | null): Promise<Developer> {
  return apiFetch<Developer>('/dev/me', undefined, loginPath);
}

export function logoutDeveloper(): Promise<void> {
  return apiFetch<void>('/dev/logout', { method: 'POST' });
}
