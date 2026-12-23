'use client';

import Link from 'next/link';
import { useState } from 'react';
import CreateAppForm from '@/features/apps/components/CreateAppForm';
import SocketQuickstart from '@/features/apps/components/SocketQuickstart';
import { type App, APP_LIMIT, APP_STATUSES, fetchApps } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import StatusLine from '@/shared/components/StatusLine';
import Table, { type Column } from '@/shared/components/Table';
import { formatDate } from '@/shared/lib/format';
import { errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';

const COLUMNS: Column<App>[] = [
  {
    key: 'name',
    header: '이름',
    rowHeader: true,
    width: '24%',
    render: app => (
      <Link className='wrap-any' href={`/apps/view?id=${app.id}`}>
        {app.name}
      </Link>
    ),
  },
  {
    key: 'status',
    header: '상태',
    width: '12%',
    render: app => <span className={APP_STATUSES[app.status].className}>{APP_STATUSES[app.status].label}</span>,
  },
  {
    key: 'key',
    header: 'API 키',
    width: '14%',
    render: app =>
      app.apiKeyPrefix ? <span className='mono key-cell'>{app.apiKeyPrefix}</span> : <span className='off'>없음</span>,
  },
  {
    key: 'webhook',
    header: '웹훅',
    width: '22%',
    render: app =>
      app.webhookUrl ? <span className='hook-url'>{app.webhookUrl}</span> : <span className='off'>꺼짐</span>,
  },
  { key: 'streamers', header: '연결된 스트리머', width: '14%', numeric: true, render: app => app.streamerCount },
  { key: 'created', header: '만든 날', width: '14%', numeric: true, render: app => formatDate(app.createdAt) },
];

export default function MyApps() {
  const { state, reload, retry } = useLoad(fetchApps);
  const [creating, setCreating] = useState(false);
  const [requested, setRequested] = useState(false);

  const apps = state.status === 'ready' ? state.data : null;
  const full = !!apps && apps.length >= APP_LIMIT;

  function openForm() {
    setRequested(false);
    setCreating(true);
  }

  return (
    <main id='main' tabIndex={-1} className='page apps-list'>
      <div className='apps-head'>
        <div>
          <h1 className='page-title'>내 앱</h1>
          {apps && (
            <p className='apps-count'>
              앱 {apps.length}개, {APP_LIMIT}개까지 만들 수 있어요
            </p>
          )}
        </div>
        <div className='apps-head-action'>
          <Button variant='primary' disabled={!apps || full} onClick={openForm}>
            앱 만들기
          </Button>
          {full && (
            <p className='apps-limit'>{APP_LIMIT}개를 모두 만들었어요. 안 쓰는 앱을 지우면 새로 만들 수 있어요.</p>
          )}
        </div>
      </div>

      {creating && (
        <CreateAppForm
          onCancel={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            setRequested(true);
            reload();
          }}
        />
      )}

      <StatusLine tone='accent'>{requested && '심사를 신청했어요. 승인되면 키를 받을 수 있어요'}</StatusLine>

      {state.status === 'loading' && <Skeleton />}
      {state.status === 'error' && (
        <ErrorPanel
          title='앱 목록을 불러오지 못했어요'
          description={errorMessage(state.error)}
          onRetry={retry}
        />
      )}
      {apps && apps.length > 0 && <Table columns={COLUMNS} rows={apps} rowKey={app => app.id} minWidth={720} />}
      {apps && apps.length === 0 && !creating && (
        <EmptyState
          title='아직 앱이 없어요'
          description='앱을 신청해 승인되면 API 키를 받을 수 있어요. 스트리머가 링크에서 허용하면 그 방송의 채팅, 후원, 구독 이벤트를 받을 수 있어요.'
          action={
            <Button variant='primary' onClick={openForm}>
              첫 앱 만들기
            </Button>
          }
        />
      )}

      <SocketQuickstart />
    </main>
  );
}
