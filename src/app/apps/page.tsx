import type { Metadata } from 'next';
import MyApps from '@/features/apps/components/MyApps';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '내 앱',
};

export default function AppsPage() {
  return (
    <>
      <DeveloperHeader account={<DeveloperAccount />} />
      <MyApps />
    </>
  );
}
