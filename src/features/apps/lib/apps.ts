import { apiFetch, jsonBody } from '@/shared/lib/api';
import type { EventType, Platform } from '@/shared/lib/events';

export const APP_LIMIT = 10;
export const APP_NAME_MAX = 50;

export type App = {
  id: string;
  name: string;
  apiKeyPrefix: string;
  webhookUrl: string | null;
  streamerCount: number;
  createdAt: string;
};

export type AppDetail = App & { connectUrl: string };

export type AppStreamer = {
  streamerId: string;
  channelName: string;
  platform: Platform;
  events: EventType[];
  grantedAt: string;
};

export function fetchApps(): Promise<App[]> {
  return apiFetch('/dev/apps');
}

export function createApp(name: string): Promise<{ id: string; name: string; apiKey: string }> {
  return apiFetch('/dev/apps', jsonBody('POST', { name }));
}

export function fetchApp(id: string): Promise<AppDetail> {
  return apiFetch(`/dev/apps/${encodeURIComponent(id)}`);
}

export function fetchAppStreamers(id: string): Promise<AppStreamer[]> {
  return apiFetch(`/dev/apps/${encodeURIComponent(id)}/streamers`);
}

export function renameApp(id: string, name: string): Promise<AppDetail> {
  return apiFetch(`/dev/apps/${id}`, jsonBody('PATCH', { name }));
}

export function rotateAppKey(id: string): Promise<{ id: string; apiKey: string }> {
  return apiFetch(`/dev/apps/${id}/key`, { method: 'POST' });
}

export function updateWebhook(
  id: string,
  webhookUrl: string | null
): Promise<{ webhookUrl: string | null; webhookSecret: string | null }> {
  return apiFetch(`/dev/apps/${id}/webhook`, jsonBody('PATCH', { webhookUrl }));
}

export function rotateWebhookSecret(id: string): Promise<{ webhookSecret: string }> {
  return apiFetch(`/dev/apps/${id}/webhook/secret`, { method: 'POST' });
}

export function deleteApp(id: string): Promise<void> {
  return apiFetch(`/dev/apps/${id}`, { method: 'DELETE' });
}
