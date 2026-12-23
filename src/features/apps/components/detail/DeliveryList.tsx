'use client';

import { useCallback, useState } from 'react';
import DeliveryPayload from '@/features/apps/components/detail/DeliveryPayload';
import {
  type Delivery,
  type DeliveryFilter,
  fetchDeliveries,
  redeliver,
} from '@/features/apps/lib/deliveries';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import StatusLine from '@/shared/components/StatusLine';
import Table, { type Column } from '@/shared/components/Table';
import { errorMessage } from '@/shared/lib/api';
import { EVENT_LABELS } from '@/shared/lib/events';
import { formatDate, formatTime } from '@/shared/lib/format';
import { useLoad } from '@/shared/lib/use-load';

type Props = {
  appId: string;
  enabled: boolean;
  filter: DeliveryFilter;
};

function DeliveryState({ delivery }: { delivery: Delivery }) {
  const retrying = delivery.status === 'pending' && delivery.attempts > 0;
  return (
    <>
      {delivery.status === 'succeeded' && <span className='on'>성공</span>}
      {delivery.status === 'failed' && <span className='failed'>실패</span>}
      {(delivery.status === 'pending' || delivery.status === 'processing') && (
        <span className='off'>{retrying ? '다시 보낼 예정' : '보내는 중'}</span>
      )}
      {retrying && <span className='delivery-sub'>{formatTime(delivery.nextAttemptAt)}</span>}
      {delivery.redeliveredFrom && <span className='delivery-sub'>다시 보냄</span>}
    </>
  );
}

function target(delivery: Delivery): string {
  return `${EVENT_LABELS[delivery.type]} ${formatDate(delivery.createdAt)} ${formatTime(delivery.createdAt)}`;
}

export default function DeliveryList({ appId, enabled, filter }: Props) {
  const load = useCallback(() => fetchDeliveries(appId, filter.status), [appId, filter]);
  const { state, retry, update } = useLoad(load);
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  if (state.status === 'loading') return <Skeleton />;
  if (state.status === 'error') {
    return <ErrorPanel title='전송 기록을 불러오지 못했어요' description={errorMessage(state.error)} onRetry={retry} />;
  }

  const { items, nextBefore } = state.data;

  async function handleRedeliver(id: string) {
    setPending(true);
    setNotice(null);
    try {
      const created = await redeliver(appId, id);
      update(data => ({ ...data, items: [created, ...data.items] }));
      setNotice('다시 보냈어요.');
    } catch (failure) {
      setNotice(errorMessage(failure, '다시 보내지 못했어요. 잠시 뒤 다시 시도해 주세요.'));
    } finally {
      setConfirmId(null);
      setPending(false);
    }
  }

  async function handleMore(before: string) {
    setLoadingMore(true);
    setNotice(null);
    try {
      const next = await fetchDeliveries(appId, filter.status, before);
      update(data => ({ items: [...data.items, ...next.items], nextBefore: next.nextBefore }));
    } catch (failure) {
      setNotice(errorMessage(failure, '더 불러오지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setLoadingMore(false);
    }
  }

  if (items.length === 0) {
    if (filter.key !== 'all') return <EmptyState compact title='이 상태의 기록이 없어요.' />;
    return (
      <EmptyState
        compact
        title={enabled ? '아직 보낸 이벤트가 없어요.' : '웹훅을 켜면 전송 기록이 여기에 쌓여요.'}
      />
    );
  }

  const columns: Column<Delivery>[] = [
    {
      key: 'sent',
      header: '보낸 시각',
      width: '22%',
      render: row => (
        <>
          {formatDate(row.createdAt)}
          <span className='delivery-sub'>{formatTime(row.createdAt)}</span>
        </>
      ),
    },
    { key: 'type', header: '이벤트', width: '13%', render: row => EVENT_LABELS[row.type] },
    { key: 'status', header: '상태', width: '23%', render: row => <DeliveryState delivery={row} /> },
    { key: 'code', header: '응답 코드', width: '13%', numeric: true, render: row => row.lastStatusCode ?? '—' },
    { key: 'attempts', header: '시도 횟수', width: '13%', numeric: true, render: row => row.attempts },
    {
      key: 'actions',
      header: '동작',
      width: '16%',
      render: row => (
        <div className='delivery-actions'>
          <Button
            variant='quiet'
            aria-label={`자세히, ${target(row)}`}
            aria-expanded={openId === row.id}
            onClick={() => setOpenId(openId === row.id ? null : row.id)}
          >
            자세히
          </Button>
          {(row.status === 'succeeded' || row.status === 'failed') && (
            <Button
              variant='quiet'
              aria-label={`다시 보내기, ${target(row)}`}
              onClick={() => {
                setNotice(null);
                setConfirmId(row.id);
              }}
            >
              다시 보내기
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <StatusLine>{notice}</StatusLine>
      <div className='delivery-table'>
        <Table
          columns={columns}
          rows={items}
          rowKey={row => row.id}
          minWidth={540}
          renderDetail={row =>
            openId === row.id || confirmId === row.id ? (
              <div className='delivery-detail'>
                {confirmId === row.id && (
                  <ConfirmPanel
                    message='이 이벤트를 웹훅 주소로 다시 보낼까요? 받는 쪽에서 같은 이벤트를 두 번 받을 수 있어요. X-Gtcast-Event-Id로 중복을 걸러 주세요.'
                    confirmLabel='다시 보내기'
                    pending={pending}
                    onConfirm={() => handleRedeliver(row.id)}
                    onCancel={() => setConfirmId(null)}
                  />
                )}
                {openId === row.id && <DeliveryPayload appId={appId} id={row.id} />}
              </div>
            ) : null
          }
        />
      </div>
      {nextBefore && (
        <div>
          <Button disabled={loadingMore} onClick={() => handleMore(nextBefore)}>
            {loadingMore ? '불러오는 중…' : '더 보기'}
          </Button>
        </div>
      )}
    </>
  );
}
