'use client';

import Link from 'next/link';
import { useState } from 'react';
import CreateAppForm from '@/features/apps/components/CreateAppForm';
import SocketQuickstart from '@/features/apps/components/SocketQuickstart';
import { type App, APP_LIMIT, fetchApps } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import OneTimeSecret from '@/shared/components/OneTimeSecret';
import Skeleton from '@/shared/components/Skeleton';
import Table, { type Column } from '@/shared/components/Table';
import { formatDate } from '@/shared/lib/format';
import { errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';
import { useSecret } from '@/shared/lib/use-secret';

const COLUMNS: Column<App>[] = [
  {
    key: 'name',
    header: '이름',
    rowHeader: true,
    width: '26%',
    render: app => (
      <Link className='wrap-any' href={`/apps/view?id=${app.id}`}>
        {app.name}
      </Link>
    ),
  },
  {
    key: 'key',
    header: 'API 키',
    width: '20%',
    render: app => <span className='mono key-cell'>{app.apiKeyPrefix}</span>,
  },
  {
    key: 'webhook',
    header: '웹훅',
    width: '26%',
    render: app =>
      app.webhookUrl ? <span className='hook-url'>{app.webhookUrl}</span> : <span className='off'>꺼짐</span>,
  },
  { key: 'streamers', header: '연결된 스트리머', width: '14%', numeric: true, render: app => app.streamerCount },
  { key: 'created', header: '만든 날', width: '14%', numeric: true, render: app => formatDate(app.createdAt) },
];

export default function MyApps() {
  const { state, reload, retry } = useLoad(fetchApps);
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useSecret<{ name: string; apiKey: string }>();

  const apps = state.status === 'ready' ? state.data : null;
  const full = !!apps && apps.length >= APP_LIMIT;

  const [discarding, setDiscarding] = useState(false);

  function openForm() {
    setDiscarding(false);
    setCreated(null);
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
          <Button variant='primary' disabled={!apps || full} onClick={created ? () => setDiscarding(true) : openForm}>
            앱 만들기
          </Button>
          {full && (
            <p className='apps-limit'>{APP_LIMIT}개를 모두 만들었어요. 안 쓰는 앱을 지우면 새로 만들 수 있어요.</p>
          )}
        </div>
      </div>

      {discarding && created && (
        <ConfirmPanel
          destructive
          message='아직 복사 안 했으면 지금 복사하세요. 새 앱을 만들면 이 키는 다시 볼 수 없어요.'
          confirmLabel='새 앱 만들기'
          onConfirm={openForm}
          onCancel={() => setDiscarding(false)}
        />
      )}

      {creating && (
        <CreateAppForm
          onCancel={() => setCreating(false)}
          onCreated={app => {
            setCreating(false);
            setCreated(app);
            reload();
          }}
        />
      )}

      {created && (
        <OneTimeSecret
          title={`${created.name} 앱을 만들었어요`}
          message='API 키는 지금 한 번만 보여요. 안전한 곳에 저장해 두세요. 잃어버리면 앱 상세에서 다시 발급할 수 있어요.'
          value={created.apiKey}
          onDismiss={() => {
            setDiscarding(false);
            setCreated(null);
          }}
        />
      )}

      {state.status === 'loading' && <Skeleton />}
      {state.status === 'error' && (
        <ErrorPanel
          title='앱 목록을 불러오지 못했어요'
          description={errorMessage(state.error)}
          onRetry={retry}
        />
      )}
      {apps && apps.length > 0 && <Table columns={COLUMNS} rows={apps} rowKey={app => app.id} minWidth={720} />}
      {apps && apps.length === 0 && !creating && !created && (
        <EmptyState
          title='아직 앱이 없어요'
          description='앱을 만들면 API 키와 스트리머 연결 링크가 생겨요. 스트리머가 링크에서 허용하면 그 방송의 채팅, 후원, 구독 이벤트를 받을 수 있어요.'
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
