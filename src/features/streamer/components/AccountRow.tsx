'use client';

import { useState } from 'react';
import { removeAccount, type StreamerAccountInfo } from '@/features/streamer/lib/streamer';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import { errorMessage } from '@/shared/lib/api';
import { PLATFORM_LABELS } from '@/shared/lib/events';
import { formatDate } from '@/shared/lib/format';

type Props = {
  account: StreamerAccountInfo;
  last: boolean;
  onRemoved: () => void;
};

export default function AccountRow({ account, last, onRemoved }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const platform = PLATFORM_LABELS[account.platform];

  async function handleRemove() {
    setPending(true);
    setFailed(null);
    try {
      await removeAccount(account.id);
      onRemoved();
    } catch (failure) {
      setFailed(errorMessage(failure, '연결을 해제하지 못했어요. 다시 시도해 주세요.'));
      setPending(false);
    }
  }

  return (
    <li className='grant'>
      <div className='grant-row'>
        <div className='grant-app'>
          <span className='grant-name wrap-any'>{account.channelName}</span>
          <span className='grant-meta'>
            {platform}, {formatDate(account.connectedAt)}에 연결
          </span>
        </div>
        <Button disabled={last} aria-label={`연결 해제, ${platform} ${account.channelName}`} onClick={() => setConfirming(true)}>
          연결 해제
        </Button>
      </div>
      {confirming && (
        <ConfirmPanel
          destructive
          message={`${account.channelName} 채널 연결을 해제할까요? 이 플랫폼 이벤트가 허용한 앱으로 더 가지 않아요.`}
          confirmLabel='연결 해제'
          pending={pending}
          onConfirm={handleRemove}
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
