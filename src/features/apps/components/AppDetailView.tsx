'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import ApiKeySection from '@/features/apps/components/detail/ApiKeySection';
import AppTitle from '@/features/apps/components/detail/AppTitle';
import ConnectLinkSection from '@/features/apps/components/detail/ConnectLinkSection';
import DeleteSection from '@/features/apps/components/detail/DeleteSection';
import DeliverySection from '@/features/apps/components/detail/DeliverySection';
import EventPanel from '@/features/apps/components/detail/EventPanel';
import LockedSection from '@/features/apps/components/detail/LockedSection';
import SoopSection from '@/features/apps/components/detail/SoopSection';
import StatusPanel from '@/features/apps/components/detail/StatusPanel';
import StreamerSection from '@/features/apps/components/detail/StreamerSection';
import WebhookSection from '@/features/apps/components/detail/WebhookSection';
import { type AppDetail, fetchApp, fetchAppStreamers } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import { ApiError, errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';

export default function AppDetailView() {
  const id = useSearchParams().get('id') ?? '';
  if (!/^\d+$/.test(id)) return <MissingApp />;
  return <AppDetailContent key={id} id={id} />;
}

function MissingApp() {
  return (
    <main id='main' tabIndex={-1} className='page deleted'>
      <h1 className='page-title'>찾을 수 없는 앱이에요</h1>
      <Button href='/apps'>내 앱으로</Button>
    </main>
  );
}

function AppDetailContent({ id }: { id: string }) {
  const load = useCallback(
    () => Promise.all([fetchApp(id), fetchAppStreamers(id)]).then(([app, streamers]) => ({ app, streamers })),
    [id]
  );
  const { state, retry, update } = useLoad(load);
  const [deletedName, setDeletedName] = useState<string | null>(null);

  if (deletedName !== null) {
    return (
      <main id='main' tabIndex={-1} className='page deleted'>
        <h1 className='page-title wrap-any'>{deletedName} 앱을 지웠어요</h1>
        <p>이 앱의 API 키, 웹훅, 연결 링크는 이제 쓸 수 없어요. 붙어 있던 소켓도 끊었어요.</p>
        <Button href='/apps'>내 앱으로</Button>
      </main>
    );
  }

  if (state.status === 'loading') {
    return (
      <main id='main' tabIndex={-1} className='page page-detail'>
        <Skeleton />
      </main>
    );
  }

  if (state.status === 'error') {
    if (state.error instanceof ApiError && state.error.status === 404) return <MissingApp />;
    return (
      <main id='main' tabIndex={-1} className='page page-detail'>
        <ErrorPanel
          title='앱을 불러오지 못했어요'
          description={errorMessage(state.error)}
          onRetry={retry}
        />
      </main>
    );
  }

  const { app, streamers } = state.data;
  const streamerCount = streamers.length;
  const approved = app.status === 'approved';
  const patch = (change: Partial<AppDetail>) => update(data => ({ ...data, app: { ...data.app, ...change } }));

  return (
    <main id='main' tabIndex={-1} className='page page-detail'>
      <AppTitle app={app} onRenamed={name => patch({ name })} />
      <StatusPanel app={app} onResubmitted={next => patch(next)} />
      <div className='detail-columns'>
        <div className='detail-main'>
          {approved ? (
            <>
              <ApiKeySection app={app} onRotated={apiKeyPrefix => patch({ apiKeyPrefix, hasKey: true })} />
              <WebhookSection app={app} onChanged={webhookUrl => patch({ webhookUrl })} />
              <DeliverySection appId={app.id} enabled={app.webhookUrl !== null} />
              <SoopSection app={app} onRequested={next => patch(next)} />
            </>
          ) : (
            <>
              <LockedSection title='API 키' />
              <LockedSection title='웹훅' />
              <LockedSection title='웹훅 전송 기록' />
              <LockedSection title='숲 사용' />
            </>
          )}
          <ConnectLinkSection url={app.connectUrl} />
          <StreamerSection streamers={streamers} count={streamerCount} />
          <DeleteSection app={app} streamerCount={streamerCount} onDeleted={() => setDeletedName(app.name)} />
        </div>
        <EventPanel soop={app.soopAccess === 'approved'} />
      </div>
    </main>
  );
}
