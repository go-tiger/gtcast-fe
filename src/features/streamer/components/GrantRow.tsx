'use client';

import { useState } from 'react';
import { errorMessage } from '@/shared/lib/api';
import { revokeGrant, type StreamerGrant } from '@/features/streamer/lib/streamer';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import { formatEvents } from '@/shared/lib/events';
import { formatDate } from '@/shared/lib/format';
import { subject, topic } from '@/shared/lib/josa';

type Props = {
  grant: StreamerGrant;
  onRevoked: () => void;
};

export default function GrantRow({ grant, onRevoked }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const date = formatDate(grant.grantedAt);
  const meta = grant.developerName ? `${subject(grant.developerName)} 만든 앱, ${date}에 허용` : `${date}에 허용`;

  async function handleRevoke() {
    setPending(true);
    setFailed(null);
    try {
      await revokeGrant(grant.id);
      onRevoked();
    } catch (failure) {
      setFailed(errorMessage(failure, '허용을 끊지 못했어요. 다시 시도해 주세요.'));
      setPending(false);
    }
  }

  return (
    <li className='grant'>
      <div className='grant-row'>
        <div className='grant-app'>
          <span className='grant-name wrap-any'>{grant.appName}</span>
          <span className='grant-meta wrap-any'>{meta}</span>
          {grant.receivesSoop && <span className='grant-meta'>치지직, 숲 이벤트를 받아요</span>}
        </div>
        <span className='grant-events'>{formatEvents(grant.events)}</span>
        <Button aria-label={`허용 끊기, ${grant.appName}`} onClick={() => setConfirming(true)}>허용 끊기</Button>
      </div>
      {confirming && (
        <ConfirmPanel
          destructive
          message={`끊으면 ${topic(grant.appName)} 바로 이벤트를 못 받아요. 다시 쓰려면 앱의 연결 링크에서 허용하면 돼요.`}
          confirmLabel='끊기'
          pending={pending}
          onConfirm={handleRevoke}
          onCancel={() => {
            setConfirming(false);
            setFailed(null);
          }}
        />
      )}
      {failed && (
        <p className='field-error' role='alert'>
          {failed}
        </p>
      )}
    </li>
  );
}
