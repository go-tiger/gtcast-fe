'use client';

import { useCallback } from 'react';
import { fetchDelivery } from '@/features/apps/lib/deliveries';
import CodeBlock from '@/shared/components/CodeBlock';
import CopyButton from '@/shared/components/CopyButton';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import { useLoad } from '@/shared/lib/use-load';

export default function DeliveryPayload({ appId, id }: { appId: string; id: string }) {
  const load = useCallback(() => fetchDelivery(appId, id), [appId, id]);
  const { state, retry } = useLoad(load);

  if (state.status === 'loading') return <Skeleton rows={2} />;
  if (state.status === 'error') {
    return <ErrorPanel title='자세한 내용을 불러오지 못했어요' description='잠시 뒤 다시 시도해 주세요.' onRetry={retry} />;
  }

  const { lastError, eventId, payload } = state.data;
  const json = JSON.stringify(payload, null, 2);

  return (
    <>
      {lastError && <p className='delivery-error'>{lastError}</p>}
      <div className='delivery-event-id'>
        <span className='mono'>X-Gtcast-Event-Id: {eventId}</span>
        <CopyButton value={eventId} />
      </div>
      <CodeBlock copyValue={json}>{json}</CodeBlock>
    </>
  );
}
