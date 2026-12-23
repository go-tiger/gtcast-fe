import type { AppStatus, SoopAccess } from '@/features/apps/lib/apps';
import { apiFetch, jsonBody } from '@/shared/lib/api';

export type AdminApp = {
  id: string;
  name: string;
  status: AppStatus;
  purpose: string;
  reviewNote: string | null;
  soopAccess: SoopAccess;
  soopReason: string | null;
  soopRequestedAt: string | null;
  developer: { githubLogin: string; name: string | null } | null;
  streamerCount: number;
  createdAt: string;
};

export type ReviewAction = 'approve' | 'reject' | 'suspend' | 'release' | 'soop/approve' | 'soop/reject' | 'soop/revoke';

export type AdminTab = AppStatus | 'soop';

export function fetchAdminApps(tab: AdminTab): Promise<AdminApp[]> {
  return apiFetch(tab === 'soop' ? '/admin/apps/soop' : `/admin/apps?status=${tab}`);
}

export function reviewApp(id: string, action: ReviewAction, note?: string): Promise<void> {
  return apiFetch(`/admin/apps/${id}/${action}`, note === undefined ? { method: 'POST' } : jsonBody('POST', { note }));
}
