import type { Metadata } from 'next';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '내 앱',
};

export default function AppsPage() {
  return (
    <>
      <DeveloperHeader account={<DeveloperAccount />} />
      <main className='page'>
        <h1 className='page-title'>내 앱</h1>
      </main>
    </>
  );
}
