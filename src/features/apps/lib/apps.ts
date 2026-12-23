import { apiFetch, jsonBody } from '@/shared/lib/api';
import type { EventType, Platform } from '@/shared/lib/events';

export const APP_LIMIT = 10;
export const APP_NAME_MAX = 50;
export const APP_PURPOSE_MIN = 10;
export const APP_PURPOSE_MAX = 500;

export type AppStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type SoopAccess = 'none' | 'requested' | 'approved' | 'rejected';

export const APP_STATUSES: Record<AppStatus, { label: string; className: string }> = {
  pending: { label: '심사 중', className: 'off' },
  approved: { label: '사용 중', className: 'on' },
  rejected: { label: '거절됨', className: 'failed' },
  suspended: { label: '정지됨', className: 'failed' },
};

export type App = {
  id: string;
  name: string;
  status: AppStatus;
  purpose: string;
  reviewNote: string | null;
  reviewedAt: string | null;
  soopAccess: SoopAccess;
  soopReason: string | null;
  soopNote: string | null;
  hasKey: boolean;
  apiKeyPrefix: string | null;
  webhookUrl: string | null;
  streamerCount: number;
  createdAt: string;
};

export type AppDetail = App & { connectUrl: string };

export type AppStreamer = {
  id: string;
  displayName: string;
  accounts: { platform: Platform; channelId: string; channelName: string }[];
  events: EventType[];
  grantedAt: string;
};

export function fetchApps(): Promise<App[]> {
  return apiFetch('/dev/apps');
}

export function createApp(name: string, purpose: string): Promise<AppDetail> {
  return apiFetch('/dev/apps', jsonBody('POST', { name, purpose }));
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

export function updatePurpose(id: string, purpose: string): Promise<AppDetail> {
  return apiFetch(`/dev/apps/${id}`, jsonBody('PATCH', { purpose }));
}

export function requestSoop(id: string, reason: string): Promise<AppDetail> {
  return apiFetch(`/dev/apps/${id}/soop`, jsonBody('POST', { reason }));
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
