'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import ConnectCard from '@/features/streamer/components/ConnectCard';
import { fetchConnectState } from '@/features/streamer/lib/streamer';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import StreamerHeader from '@/shared/components/StreamerHeader';
import { ApiError, errorMessage } from '@/shared/lib/api';
import { direction } from '@/shared/lib/josa';
import { useLoad } from '@/shared/lib/use-load';

export default function ConnectView() {
  const searchParams = useSearchParams();
  const appId = searchParams.get('appId') ?? '';
  const returned = searchParams.get('done') === '1';
  return <ConnectContent key={appId} appId={appId} returned={returned} />;
}

function ConnectContent({ appId, returned }: { appId: string; returned: boolean }) {
  const load = useCallback(() => fetchConnectState(appId), [appId]);
  const { state, reload, retry } = useLoad(load);
  const channel = state.status === 'ready' ? state.data.streamer?.channelName : undefined;
  const missing = state.status === 'error' && state.error instanceof ApiError && state.error.status === 404;
  const unavailable = state.status === 'error' && state.error instanceof ApiError && state.error.status === 403;

  return (
    <div className='connect-screen'>
      <StreamerHeader variant='connect'>
        {channel && <span className='account-name' title={channel}>
            {direction(channel)} 로그인됨
          </span>}
      </StreamerHeader>
      <main id='main' tabIndex={-1} className='connect-main'>
        <div className='connect-card'>
          {state.status === 'loading' && <Skeleton />}
          {missing && (
            <div className='connect-result'>
              <h1 className='page-title page-title-connect'>찾을 수 없는 앱이에요</h1>
              <p>링크가 잘못됐거나 개발자가 앱을 지웠어요. 링크를 보낸 사람에게 다시 물어봐 주세요.</p>
            </div>
          )}
          {unavailable && (
            <div className='connect-result'>
              <h1 className='page-title page-title-connect'>{errorMessage(state.error)}</h1>
              <p>링크를 보낸 사람에게 다시 물어봐 주세요.</p>
            </div>
          )}
          {state.status === 'error' && !missing && !unavailable && (
            <ErrorPanel
              title='앱 정보를 불러오지 못했어요'
              description={errorMessage(state.error)}
              onRetry={retry}
            />
          )}
          {state.status === 'ready' && <ConnectCard data={state.data} returned={returned} onChanged={reload} />}
        </div>
      </main>
      <footer className='connect-footer'>
        허용은 <Link href='/me'>연결 관리</Link>에서 언제든 끊을 수 있어요.
      </footer>
    </div>
  );
}
