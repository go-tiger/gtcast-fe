import type { Metadata } from 'next';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '앱 상세',
};

export default function AppDetailPage() {
  return (
    <>
      <DeveloperHeader account={<DeveloperAccount />} />
      <main className='page page-detail'>
        <h1 className='page-title'>앱 상세</h1>
      </main>
    </>
  );
}
