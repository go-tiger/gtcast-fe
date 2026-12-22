import type { Metadata } from 'next';
import Button from '@/shared/components/Button';
import DeveloperHeader from '@/shared/components/DeveloperHeader';

export const metadata: Metadata = {
  title: '문서',
};

export default function DocsPage() {
  return (
    <>
      <DeveloperHeader
        account={
          <Button variant='quiet' href='/login'>
            로그인
          </Button>
        }
      />
      <main className='page page-docs'>
        <h1 className='page-title'>문서</h1>
      </main>
    </>
  );
}
