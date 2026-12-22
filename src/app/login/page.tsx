import type { Metadata } from 'next';
import { Suspense } from 'react';
import LoginChoices from '@/features/auth/components/LoginChoices';
import LoginHeader from '@/shared/components/LoginHeader';
import StatusLine from '@/shared/components/StatusLine';

export const metadata: Metadata = {
  title: '로그인',
};

const NOTICES: Record<string, string> = {
  apps: '내 앱을 보려면 개발자로 로그인해 주세요',
  me: '연결 관리를 보려면 스트리머로 로그인해 주세요',
};

async function FromNotice({ searchParams }: Pick<PageProps<'/login'>, 'searchParams'>) {
  const { from } = await searchParams;
  const notice = typeof from === 'string' && Object.hasOwn(NOTICES, from) ? NOTICES[from] : null;
  if (!notice) return null;
  return <StatusLine tone='accent'>{notice}</StatusLine>;
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <>
      <LoginHeader />
      <main className='page login'>
        <div className='login-intro'>
          <h1>치지직 방송 이벤트를 앱으로 받아요</h1>
          <p>
            채팅, 후원, 구독을 한 가지 형식으로 모아 소켓, 웹훅, REST로 보내 드려요. 어떤 일로 오셨는지 골라 주세요.
          </p>
        </div>
        <Suspense>
          <FromNotice searchParams={searchParams} />
        </Suspense>
        <LoginChoices />
        <p className='login-note'>같은 치지직 계정으로 둘 다 로그인해도 개발자와 스트리머는 따로 관리돼요.</p>
      </main>
    </>
  );
}
