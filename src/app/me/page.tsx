import type { Metadata } from 'next';
import StreamerHeader from '@/shared/components/StreamerHeader';

export const metadata: Metadata = {
  title: '연결 관리',
};

export default function MePage() {
  return (
    <>
      <StreamerHeader />
      <main className='page page-me'>
        <h1 className='page-title'>연결 관리</h1>
      </main>
    </>
  );
}
