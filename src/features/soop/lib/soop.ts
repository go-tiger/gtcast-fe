import { apiFetch, jsonBody, STREAMER_LOGIN_PATH } from '@/shared/lib/api';

export type SoopRequest = {
  id: string;
  code: string;
  expiresAt: string;
  live: boolean;
  restricted: boolean;
};

export type SoopCheck = {
  status: 'pending' | 'verified' | 'expired' | 'failed';
  live: boolean;
  restricted: boolean;
  message?: string;
};

export type SoopFlow = {
  create: (soopId: string) => Promise<SoopRequest>;
  check: (id: string) => Promise<SoopCheck>;
};

export const SOOP_LINK_FLOW: SoopFlow = {
  create: soopId => apiFetch('/streamer/soop', jsonBody('POST', { soopId }), STREAMER_LOGIN_PATH),
  check: id => apiFetch(`/streamer/soop/${id}`, undefined, STREAMER_LOGIN_PATH),
};

export const SOOP_LOGIN_FLOW: SoopFlow = {
  create: soopId => apiFetch('/login/soop', jsonBody('POST', { soopId }), null),
  check: id => apiFetch(`/login/soop/${id}`, undefined, null),
};
