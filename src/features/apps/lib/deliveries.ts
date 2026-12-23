import { apiFetch } from '@/shared/lib/api';
import type { EventType } from '@/shared/lib/events';

export type DeliveryStatus = 'pending' | 'processing' | 'succeeded' | 'failed';

export type Delivery = {
  id: string;
  eventId: string;
  type: EventType;
  status: DeliveryStatus;
  attempts: number;
  lastStatusCode: number | null;
  lastError: string | null;
  nextAttemptAt: string;
  deliveredAt: string | null;
  createdAt: string;
  redeliveredFrom: string | null;
};

export type DeliveryDetail = Delivery & { payload: unknown };

export type DeliveryPage = { items: Delivery[]; nextBefore: string | null };

export const DELIVERY_FILTERS = [
  { key: 'all', label: '전체', status: null },
  { key: 'succeeded', label: '성공', status: 'succeeded' },
  { key: 'failed', label: '실패', status: 'failed' },
  { key: 'sending', label: '보내는 중', status: 'pending,processing' },
] as const;

export type DeliveryFilter = (typeof DELIVERY_FILTERS)[number];

function deliveriesPath(appId: string): string {
  return `/dev/apps/${encodeURIComponent(appId)}/deliveries`;
}

export function fetchDeliveries(appId: string, status: string | null, before?: string): Promise<DeliveryPage> {
  const query = new URLSearchParams();
  if (status) query.set('status', status);
  if (before) query.set('before', before);
  const search = query.toString();
  return apiFetch(search ? `${deliveriesPath(appId)}?${search}` : deliveriesPath(appId));
}

export function fetchDelivery(appId: string, id: string): Promise<DeliveryDetail> {
  return apiFetch(`${deliveriesPath(appId)}/${id}`);
}

export function redeliver(appId: string, id: string): Promise<Delivery> {
  return apiFetch(`${deliveriesPath(appId)}/${id}/redeliver`, { method: 'POST' });
}
