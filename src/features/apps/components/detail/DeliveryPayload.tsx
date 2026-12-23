'use client';

import { useCallback } from 'react';
import { fetchDelivery } from '@/features/apps/lib/deliveries';
import CodeBlock from '@/shared/components/CodeBlock';
import CopyButton from '@/shared/components/CopyButton';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import { errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';

function explainFailure(lastError: string, statusCode: number | null): string {
  if (lastError.startsWith('취소됨')) return lastError;
  if (statusCode) return `받는 서버가 ${statusCode}로 답했어요. 서버 로그를 확인한 뒤 다시 보내 주세요.`;
  if (lastError.startsWith('TimeoutError')) return '5초 안에 답이 없었어요. 받는 서버의 처리 시간을 줄인 뒤 다시 보내 주세요.';
  return '받는 서버에 연결하지 못했어요. 주소와 서버 상태를 확인한 뒤 다시 보내 주세요.';
}

export default function DeliveryPayload({ appId, id }: { appId: string; id: string }) {
  const load = useCallback(() => fetchDelivery(appId, id), [appId, id]);
  const { state, retry } = useLoad(load);

  if (state.status === 'loading') return <Skeleton rows={2} />;
  if (state.status === 'error') {
    return <ErrorPanel title='자세한 내용을 불러오지 못했어요' description={errorMessage(state.error)} onRetry={retry} />;
  }

  const { lastError, lastStatusCode, eventId, payload } = state.data;
  const json = JSON.stringify(payload, null, 2);

  return (
    <>
      {lastError && (
        <div>
          <p className='delivery-error'>{explainFailure(lastError, lastStatusCode)}</p>
          {!lastError.startsWith('취소됨') && <span className='delivery-sub wrap-any'>{lastError}</span>}
        </div>
      )}
      <div className='delivery-event-id'>
        <span className='mono'>X-Gtcast-Event-Id: {eventId}</span>
        <CopyButton value={eventId} />
      </div>
      <CodeBlock copyValue={json}>{json}</CodeBlock>
    </>
  );
}
