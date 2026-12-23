import { apiFetch, jsonBody, STREAMER_LOGIN_PATH } from '@/shared/lib/api';
import type { EventType, Platform } from '@/shared/lib/events';
import { API_URL } from '@/shared/lib/site';

export type StreamerAccountInfo = {
  id: string;
  platform: Platform;
  channelId: string;
  channelName: string;
  connectedAt: string;
};

export type StreamerMe = {
  id: string;
  displayName: string;
  accounts: StreamerAccountInfo[];
};

export type StreamerGrant = {
  id: string;
  appId: string;
  appName: string;
  developerName: string | null;
  receivesSoop: boolean;
  events: EventType[];
  grantedAt: string;
};

export type ConnectState = {
  app: { id: string; name: string; developerName: string | null; receivesSoop: boolean };
  streamer: { displayName: string; accounts: { platform: Platform; channelName: string }[] } | null;
  canAllow: boolean;
  grant: { grantedAt: string } | null;
};

export function fetchMyConnections(): Promise<{ me: StreamerMe; grants: StreamerGrant[] }> {
  return Promise.all([
    apiFetch<StreamerMe>('/streamer/me', undefined, STREAMER_LOGIN_PATH),
    apiFetch<StreamerGrant[]>('/streamer/grants', undefined, STREAMER_LOGIN_PATH),
  ]).then(([me, grants]) => ({ me, grants }));
}

export function revokeGrant(grantId: string): Promise<void> {
  return apiFetch(`/streamer/grants/${grantId}/revoke`, jsonBody('POST', {}), STREAMER_LOGIN_PATH);
}

export function logoutStreamer(): Promise<void> {
  return apiFetch('/streamer/logout', jsonBody('POST', {}), null);
}

export function fetchConnectState(appId: string): Promise<ConnectState> {
  return apiFetch(`/streamer/apps/${encodeURIComponent(appId)}`, undefined, null);
}

export function allowApp(appId: string): Promise<{ grantedAt: string }> {
  return apiFetch(`/streamer/apps/${encodeURIComponent(appId)}/grant`, jsonBody('POST', {}), null);
}

export function removeAccount(accountId: string): Promise<void> {
  return apiFetch(`/streamer/accounts/${accountId}`, { method: 'DELETE' }, STREAMER_LOGIN_PATH);
}

export const CHZZK_LINK_URL = `${API_URL}/platforms/chzzk/connect?purpose=link`;

export function chzzkConnectUrl(appId: string): string {
  return `${API_URL}/platforms/chzzk/connect?appId=${encodeURIComponent(appId)}`;
}
