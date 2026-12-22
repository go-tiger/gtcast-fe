import type { Metadata } from 'next';
import { Suspense } from 'react';
import ConnectView from '@/features/streamer/components/ConnectView';

export const metadata: Metadata = {
  title: '앱 허용',
};

export default function ConnectPage() {
  return (
    <Suspense>
      <ConnectView />
    </Suspense>
  );
}
