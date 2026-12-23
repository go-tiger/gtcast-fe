import type { Metadata } from 'next';
import AdminView from '@/features/admin/components/AdminView';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '운영',
};

export default function AdminPage() {
  return (
    <>
      <DeveloperHeader account={<DeveloperAccount />} />
      <AdminView />
    </>
  );
}
