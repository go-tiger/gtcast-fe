import { DEVELOPER_LOGIN_URL, STREAMER_LOGIN_URL } from '@/features/auth/lib/developer';
import Button from '@/shared/components/Button';

export default function LoginChoices() {
  return (
    <div className='login-split'>
      <section className='login-column' aria-labelledby='login-developer'>
        <h2 id='login-developer'>개발자</h2>
        <p>앱을 신청하고 승인되면 API 키를 받아요. 스트리머가 허용하면 그 방송의 이벤트가 내 서버로 와요.</p>
        <ul>
          <li>앱은 10개까지 만들 수 있어요</li>
          <li>GitHub 로그인은 본인 확인에만 쓰고 토큰은 저장하지 않아요</li>
        </ul>
        <Button variant='primary' size='large' href={DEVELOPER_LOGIN_URL}>
          GitHub으로 개발자 로그인
        </Button>
      </section>
      <section className='login-column' aria-labelledby='login-streamer'>
        <h2 id='login-streamer'>스트리머</h2>
        <p>내 방송 이벤트를 받는 앱을 보고, 필요 없는 앱은 허용을 끊어요.</p>
        <ul>
          <li>앱 허용은 개발자가 보낸 연결 링크에서 해요</li>
          <li>허용을 끊으면 그 앱은 바로 이벤트를 못 받아요</li>
        </ul>
        <Button variant='chzzk' size='large' href={STREAMER_LOGIN_URL}>
          치지직으로 스트리머 로그인
        </Button>
        <Button variant='soop' size='large' href='/login/soop'>
          숲으로 스트리머 로그인
        </Button>
        <span className='field-help'>씨미는 준비 중이에요</span>
      </section>
    </div>
  );
}
