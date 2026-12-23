'use client';

import { useRef } from 'react';
import GrantRow from '@/features/streamer/components/GrantRow';
import PlatformSection from '@/features/streamer/components/PlatformSection';
import StreamerAccount from '@/features/streamer/components/StreamerAccount';
import { fetchMyConnections } from '@/features/streamer/lib/streamer';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import StatusLine from '@/shared/components/StatusLine';
import StreamerHeader from '@/shared/components/StreamerHeader';
import { errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';
import { useSecret } from '@/shared/lib/use-secret';

export default function MyConnections() {
  const { state, reload, retry, update } = useLoad(fetchMyConnections);
  const [notice, setNotice] = useSecret<string>();
  const data = state.status === 'ready' ? state.data : null;
  const grantsRef = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <StreamerHeader>{data && <StreamerAccount displayName={data.me.displayName} />}</StreamerHeader>
      <main id='main' tabIndex={-1} className='page page-me'>
        <div>
          <h1 className='page-title'>연결 관리</h1>
          <p className='page-lead'>내 방송 이벤트를 받는 앱을 보고, 필요 없는 앱은 끊을 수 있어요.</p>
        </div>

        {state.status === 'loading' && <Skeleton />}
        {state.status === 'error' && (
          <ErrorPanel
            title='연결 정보를 불러오지 못했어요'
            description={errorMessage(state.error)}
            onRetry={retry}
          />
        )}

        {data && (
          <>
            <PlatformSection
              accounts={data.me.accounts}
              onLinked={reload}
              onRemoved={id =>
                update(current => ({
                  ...current,
                  me: { ...current.me, accounts: current.me.accounts.filter(account => account.id !== id) },
                }))
              }
            />

            <section className='me-section' aria-labelledby='grants'>
              <div className='me-section-head'>
                <h2 id='grants' ref={grantsRef} tabIndex={-1}>허용한 앱</h2>
                <span>{data.grants.length}개</span>
              </div>
              <StatusLine>{notice}</StatusLine>
              {data.grants.length > 0 ? (
                <ul className='grants'>
                  {data.grants.map(grant => (
                    <GrantRow
                      key={grant.id}
                      grant={grant}
                      onRevoked={() => {
                        grantsRef.current?.focus();
                        update(current => ({
                          ...current,
                          grants: current.grants.filter(item => item.id !== grant.id),
                        }));
                        setNotice(`${grant.appName}의 허용을 끊었어요.`);
                      }}
                    />
                  ))}
                </ul>
              ) : (
                <EmptyState
                  compact
                  title='허용한 앱이 없어요'
                  description='개발자에게 받은 연결 링크를 열면 여기에 앱이 생겨요.'
                />
              )}
            </section>
          </>
        )}
      </main>
    </>
  );
}
