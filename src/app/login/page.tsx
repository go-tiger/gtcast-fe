import type { Metadata } from 'next';
import { Suspense } from 'react';
import FromNotice from '@/features/auth/components/FromNotice';
import LoginChoices from '@/features/auth/components/LoginChoices';
import LoginHeader from '@/shared/components/LoginHeader';

export const metadata: Metadata = {
  title: '로그인',
};

export default function LoginPage() {
  return (
    <>
      <LoginHeader />
      <main id='main' tabIndex={-1} className='page login'>
        <div className='login-intro'>
          <h1>치지직 방송 이벤트를 앱으로 받아요</h1>
          <p>
            채팅, 후원, 구독을 한 가지 형식으로 모아 소켓, 웹훅, REST로 보내 드려요. 어떤 일로 오셨는지 골라 주세요.
          </p>
        </div>
        <Suspense>
          <FromNotice />
        </Suspense>
        <LoginChoices />
        <p className='login-note'>개발자는 GitHub, 스트리머는 치지직이나 숲 계정으로 로그인하고 따로 관리돼요.</p>
      </main>
    </>
  );
}
