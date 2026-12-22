import type { Metadata } from 'next';
import DocsContent from '@/features/docs/components/DocsContent';
import DocsHeader from '@/features/docs/components/DocsHeader';

export const metadata: Metadata = {
  title: '문서',
};

export default function DocsPage() {
  return (
    <>
      <DocsHeader />
      <DocsContent />
    </>
  );
}
