'use client';

import { notFound } from 'next/navigation';
import { useCallback, useState } from 'react';
import ReviewList from '@/features/admin/components/ReviewList';
import type { AdminTab } from '@/features/admin/lib/admin';
import { type AppStatus, APP_STATUSES } from '@/features/apps/lib/apps';
import { fetchDeveloper } from '@/features/auth/lib/developer';
import Button from '@/shared/components/Button';
import ErrorPanel from '@/shared/components/ErrorPanel';
import Skeleton from '@/shared/components/Skeleton';
import { errorMessage } from '@/shared/lib/api';
import { useLoad } from '@/shared/lib/use-load';

export default function AdminView() {
  const load = useCallback(() => fetchDeveloper(), []);
  const { state, retry } = useLoad(load);
  const [status, setStatus] = useState<AdminTab>('pending');

  if (state.status === 'ready' && !state.data.isAdmin) notFound();

  return (
    <main id='main' tabIndex={-1} className='page apps-list'>
      {state.status === 'loading' && <Skeleton />}
      {state.status === 'error' && (
        <ErrorPanel title='화면을 불러오지 못했어요' description={errorMessage(state.error)} onRetry={retry} />
      )}
      {state.status === 'ready' && (
        <>
          <h1 className='page-title'>앱 심사</h1>
          <div className='filter-group' role='group' aria-label='상태'>
            {(Object.keys(APP_STATUSES) as AppStatus[]).map(key => (
              <Button key={key} aria-pressed={status === key} onClick={() => setStatus(key)}>
                {APP_STATUSES[key].label}
              </Button>
            ))}
            <Button aria-pressed={status === 'soop'} onClick={() => setStatus('soop')}>
              숲 신청
            </Button>
          </div>
          <ReviewList key={status} status={status} />
        </>
      )}
    </main>
  );
}
