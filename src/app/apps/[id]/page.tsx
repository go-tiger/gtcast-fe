import type { Metadata } from 'next';
import { Suspense } from 'react';
import AppDetailView from '@/features/apps/components/AppDetailView';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '앱 상세',
};

export default function AppDetailPage() {
  return (
    <>
      <DeveloperHeader account={<DeveloperAccount />} />
      <Suspense>
        <AppDetailView />
      </Suspense>
    </>
  );
}
