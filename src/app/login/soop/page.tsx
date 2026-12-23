import type { Metadata } from 'next';
import SoopLogin from '@/features/soop/components/SoopLogin';
import LoginHeader from '@/shared/components/LoginHeader';

export const metadata: Metadata = {
  title: '숲 로그인',
};

export default function SoopLoginPage() {
  return (
    <>
      <LoginHeader />
      <main id='main' tabIndex={-1} className='page login'>
        <div className='login-intro'>
          <h1>숲으로 스트리머 로그인</h1>
          <p>숲 아이디를 적고 받은 코드를 내 방송 채팅방에 치면 본인 확인이 끝나요.</p>
        </div>
        <SoopLogin />
      </main>
    </>
  );
}
