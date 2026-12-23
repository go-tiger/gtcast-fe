'use client';

import { useState } from 'react';
import { allowApp, chzzkConnectUrl, type ConnectState } from '@/features/streamer/lib/streamer';
import Button from '@/shared/components/Button';
import { ApiError, errorMessage } from '@/shared/lib/api';
import { formatDateLong } from '@/shared/lib/format';
import { subject, topic } from '@/shared/lib/josa';

const EVENT_DETAILS = [
  ['채팅', '시청자 닉네임과 채팅 내용'],
  ['후원', '후원한 닉네임, 금액, 메시지'],
  ['구독', '구독한 닉네임, 등급, 개월 수'],
];

type Props = {
  data: ConnectState;
  returned: boolean;
  onChanged: () => void;
};

export default function ConnectCard({ data, returned, onChanged }: Props) {
  const { app, streamer, canAllow, grant } = data;
  const [allowed, setAllowed] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const name = streamer?.displayName ?? '';

  async function handleAllow() {
    setPending(true);
    setFailed(null);
    try {
      await allowApp(app.id);
      setAllowed(true);
      onChanged();
    } catch (failure) {
      const expired = failure instanceof ApiError && (failure.status === 401 || failure.status === 409);
      if (expired) onChanged();
      else setFailed(errorMessage(failure, '허용하지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setPending(false);
    }
  }

  if (grant && (allowed || returned)) {
    return (
      <div className='connect-result wrap-any'>
        <h1 className='page-title page-title-connect wrap-any'>허용했어요</h1>
        <p>
          {subject(app.name)} 이제 {name} 계정에 연결한 플랫폼의 채팅, 후원, 구독 이벤트를 받아요. 이 창은 닫아도 돼요.
        </p>
        <Button href='/me'>연결 관리 보기</Button>
      </div>
    );
  }

  if (grant) {
    return (
      <div className='connect-result wrap-any'>
        <h1 className='page-title page-title-connect wrap-any'>이미 허용한 앱이에요</h1>
        <p>
          {topic(app.name)} {formatDateLong(grant.grantedAt)}부터 {name} 계정에 연결한 플랫폼의 이벤트를 받고 있어요.
        </p>
        <Button href='/me'>연결 관리 보기</Button>
      </div>
    );
  }

  return (
    <div className='connect-ask wrap-any'>
      <div className='connect-intro'>
        <h1 className='page-title page-title-connect wrap-any'>{subject(app.name)} 내 방송 이벤트를 받으려고 해요</h1>
        <p>
          허용하면 이 앱이 아래 이벤트를 방송 중에 바로 받아요. 연결한 플랫폼의 이벤트가 가고, 나중에 추가하는 플랫폼도 포함돼요.
        </p>
        <p>
          {app.receivesSoop
            ? '치지직, 숲 이벤트를 받아요.'
            : '숲 이벤트는 운영자가 승인한 앱에만 가요. 승인되면 다시 묻지 않고 보내요.'}
        </p>
      </div>
      <dl className='connect-events'>
        {EVENT_DETAILS.map(([name, detail]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className='connect-note'>
        {app.developerName && `만든 사람: ${app.developerName}. `}치지직 로그인 정보는 이 앱에 넘어가지 않아요.
      </p>
      {canAllow ? (
        <div className='connect-actions'>
          <Button variant='primary' size='large' disabled={pending} onClick={handleAllow}>
            {pending ? '허용 중…' : `${name} 계정으로 허용`}
          </Button>
          <a className='connect-other' href={chzzkConnectUrl(app.id)}>
            다른 치지직 계정으로 연결
          </a>
        </div>
      ) : (
        <div className='connect-actions'>
          <Button variant='primary' size='large' href={chzzkConnectUrl(app.id)}>
            치지직으로 연결하고 허용
          </Button>
          <span className='connect-help'>치지직 화면에서 로그인한 뒤 이 화면으로 돌아와요.</span>
        </div>
      )}
      {failed && (
        <p className='field-error' role='alert'>
          {failed}
        </p>
      )}
    </div>
  );
}
