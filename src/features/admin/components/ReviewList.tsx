'use client';

import { useCallback, useState } from 'react';
import { type AdminApp, fetchAdminApps, type ReviewAction, reviewApp } from '@/features/admin/lib/admin';
import { type AppStatus, APP_STATUSES } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import Table, { type Column } from '@/shared/components/Table';
import TextArea from '@/shared/components/TextArea';
import { errorMessage } from '@/shared/lib/api';
import { formatDate } from '@/shared/lib/format';
import { useLoad } from '@/shared/lib/use-load';

const NOTE_MAX = 500;
const PURPOSE_PREVIEW = 80;

const CONFIRMS = {
  reject: { label: '거절', message: '이 앱 신청을 거절할까요? 사유는 개발자에게 보여요.' },
  suspend: { label: '정지', message: '이 앱을 정지할까요? 붙어 있던 소켓이 바로 끊겨요. 사유는 개발자에게 보여요.' },
  release: { label: '정지 해제', message: '정지를 해제할까요? 앱을 다시 쓸 수 있게 돼요.' },
};

type Selected = { app: AdminApp; action: keyof typeof CONFIRMS };

export default function ReviewList({ status }: { status: AppStatus }) {
  const load = useCallback(() => fetchAdminApps(status), [status]);
  const { state, reload, retry } = useLoad(load);
  const [selected, setSelected] = useState<Selected | null>(null);
  const [note, setNote] = useState('');
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  function select(next: Selected | null) {
    setSelected(next);
    setNote('');
    setFailed(null);
  }

  async function run(app: AdminApp, action: ReviewAction) {
    const needsNote = action === 'reject' || action === 'suspend';
    if (needsNote && !note.trim()) return setFailed('사유를 적어 주세요.');
    setPending(true);
    setFailed(null);
    try {
      await reviewApp(app.id, action, needsNote ? note.trim() : undefined);
      select(null);
      reload();
    } catch (failure) {
      setFailed(errorMessage(failure, '처리하지 못했어요. 다시 시도해 주세요.'));
      reload();
    } finally {
      setPending(false);
    }
  }

  const columns: Column<AdminApp>[] = [
    {
      key: 'name',
      header: '앱',
      rowHeader: true,
      width: '18%',
      render: app => <span className='wrap-any'>{app.name}</span>,
    },
    {
      key: 'developer',
      header: '개발자',
      width: '14%',
      render: app =>
        app.developer ? (
          <span className='wrap-any' translate='no'>
            {app.developer.name ? `${app.developer.name} (${app.developer.githubLogin})` : app.developer.githubLogin}
          </span>
        ) : (
          <span className='off'>없음</span>
        ),
    },
    {
      key: 'purpose',
      header: '목적',
      width: '32%',
      render: app =>
        app.purpose.length > PURPOSE_PREVIEW ? (
          <details>
            <summary className='wrap-any'>{app.purpose.slice(0, PURPOSE_PREVIEW)}…</summary>
            <p className='purpose-cell'>{app.purpose}</p>
          </details>
        ) : (
          <span className='purpose-cell'>{app.purpose}</span>
        ),
    },
    { key: 'created', header: '만든 날', width: '12%', numeric: true, render: app => formatDate(app.createdAt) },
    { key: 'streamers', header: '스트리머', width: '8%', numeric: true, render: app => app.streamerCount },
    {
      key: 'actions',
      header: '동작',
      width: '16%',
      render: app => (
        <div className='review-actions'>
          {app.status === 'pending' && (
            <>
              <Button disabled={pending} aria-label={`${app.name} 승인`} onClick={() => run(app, 'approve')}>
                승인
              </Button>
              <Button variant='quiet' aria-label={`${app.name} 거절`} onClick={() => select({ app, action: 'reject' })}>
                거절
              </Button>
            </>
          )}
          {app.status === 'approved' && (
            <Button variant='quiet' aria-label={`${app.name} 정지`} onClick={() => select({ app, action: 'suspend' })}>
              정지
            </Button>
          )}
          {app.status === 'suspended' && (
            <Button aria-label={`${app.name} 정지 해제`} onClick={() => select({ app, action: 'release' })}>
              정지 해제
            </Button>
          )}
        </div>
      ),
    },
  ];

  if (state.status === 'loading') return <Skeleton />;
  if (state.status === 'error') {
    return <ErrorPanel title='앱 목록을 불러오지 못했어요' description={errorMessage(state.error)} onRetry={retry} />;
  }

  return (
    <>
      {state.data.length === 0 ? (
        <EmptyState compact title={`${APP_STATUSES[status].label} 앱이 없어요`} />
      ) : (
        <Table columns={columns} rows={state.data} rowKey={app => app.id} minWidth={840} />
      )}
      {selected && (
        <div className='review-form' key={`${selected.app.id}:${selected.action}`}>
          {selected.action !== 'release' && (
            <TextArea
              label={`${selected.app.name} ${CONFIRMS[selected.action].label} 사유`}
              name='reviewNote'
              maxLength={NOTE_MAX}
              value={note}
              onChange={event => setNote(event.target.value)}
            />
          )}
          <ConfirmPanel
            destructive={selected.action !== 'release'}
            message={`${selected.app.name}: ${CONFIRMS[selected.action].message}`}
            confirmLabel={CONFIRMS[selected.action].label}
            pending={pending}
            onConfirm={() => run(selected.app, selected.action)}
            onCancel={() => select(null)}
          />
        </div>
      )}
      {failed && (
        <p className='field-error' role='alert'>
          {failed}
        </p>
      )}
    </>
  );
}
