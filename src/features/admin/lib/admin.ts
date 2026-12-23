import type { AppStatus } from '@/features/apps/lib/apps';
import { apiFetch, jsonBody } from '@/shared/lib/api';

export type AdminApp = {
  id: string;
  name: string;
  status: AppStatus;
  purpose: string;
  reviewNote: string | null;
  developer: { githubLogin: string; name: string | null } | null;
  streamerCount: number;
  createdAt: string;
};

export type ReviewAction = 'approve' | 'reject' | 'suspend' | 'release';

export function fetchAdminApps(status: AppStatus): Promise<AdminApp[]> {
  return apiFetch(`/admin/apps?status=${status}`);
}

export function reviewApp(id: string, action: ReviewAction, note?: string): Promise<void> {
  return apiFetch(`/admin/apps/${id}/${action}`, note === undefined ? { method: 'POST' } : jsonBody('POST', { note }));
}
