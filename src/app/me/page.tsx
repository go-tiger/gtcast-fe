import type { Metadata } from 'next';
import { Suspense } from 'react';
import MyConnections from '@/features/streamer/components/MyConnections';

export const metadata: Metadata = {
  title: '연결 관리',
};

export default function MePage() {
  return (
    <Suspense>
      <MyConnections />
    </Suspense>
  );
}
