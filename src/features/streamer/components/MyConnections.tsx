'use client';

import { useRef } from 'react';
import GrantRow from '@/features/streamer/components/GrantRow';
import StreamerAccount from '@/features/streamer/components/StreamerAccount';
import { fetchMyConnections, type StreamerMe } from '@/features/streamer/lib/streamer';
import EmptyState from '@/shared/components/EmptyState';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import StatusLine from '@/shared/components/StatusLine';
import StreamerHeader from '@/shared/components/StreamerHeader';
import Table, { type Column } from '@/shared/components/Table';
import { errorMessage } from '@/shared/lib/api';
import { PLATFORM_LABELS } from '@/shared/lib/events';
import { formatDate } from '@/shared/lib/format';
import { useLoad } from '@/shared/lib/use-load';
import { useSecret } from '@/shared/lib/use-secret';

type Account = StreamerMe['accounts'][number];

const COLUMNS: Column<Account>[] = [
  { key: 'platform', header: '플랫폼', width: '30%', render: account => PLATFORM_LABELS[account.platform] },
  { key: 'channel', header: '채널', width: '40%', rowHeader: true, render: account => account.channelName },
  { key: 'date', header: '연결한 날', width: '30%', numeric: true, render: account => formatDate(account.connectedAt) },
];

export default function MyConnections() {
  const { state, retry, update } = useLoad(fetchMyConnections);
  const [notice, setNotice] = useSecret<string>();
  const data = state.status === 'ready' ? state.data : null;
  const grantsRef = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <StreamerHeader>{data && <StreamerAccount channelName={data.me.channelName} />}</StreamerHeader>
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
            <section className='me-section' aria-labelledby='accounts'>
              <h2 id='accounts'>연결된 계정</h2>
              <Table columns={COLUMNS} rows={data.me.accounts} rowKey={account => account.platform} />
            </section>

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
