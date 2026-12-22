import type { Metadata } from 'next';
import StreamerHeader from '@/shared/components/StreamerHeader';

export const metadata: Metadata = {
  title: '앱 허용',
};

export default function ConnectPage() {
  return (
    <>
      <StreamerHeader variant='connect' />
      <main className='page page-connect'>
        <h1 className='page-title page-title-connect'>앱 허용</h1>
      </main>
    </>
  );
}
