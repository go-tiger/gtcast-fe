'use client';

import { useState } from 'react';
import { errorMessage } from '@/shared/lib/api';
import { type AppDetail, rotateAppKey } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import OneTimeSecret from '@/shared/components/OneTimeSecret';
import { useSecret } from '@/shared/lib/use-secret';

const KEY_PREFIX_LENGTH = 8;

type Props = {
  app: AppDetail;
  onRotated: (prefix: string) => void;
};

export default function ApiKeySection({ app, onRotated }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [apiKey, setApiKey] = useSecret<string>();

  async function handleRotate() {
    setPending(true);
    setFailed(null);
    try {
      const next = await rotateAppKey(app.id);
      setApiKey(next.apiKey);
      onRotated(next.apiKey.slice(0, KEY_PREFIX_LENGTH));
      setConfirming(false);
    } catch (failure) {
      setFailed(errorMessage(failure, app.hasKey ? '키를 재발급하지 못했어요. 다시 시도해 주세요.' : '키를 발급하지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setPending(false);
    }
  }

  return (
    <section className='detail-section' aria-labelledby='section-key'>
      <h2 id='section-key'>API 키</h2>
      {app.hasKey ? (
        <div className='detail-row'>
          <div>
            <span className='key-prefix'>
              {app.apiKeyPrefix}
              <span className='off'>••••••••••••</span>
            </span>
            <span className='detail-hint'>키 전체는 발급할 때 한 번만 보여요.</span>
          </div>
          <Button onClick={() => setConfirming(true)}>키 재발급</Button>
        </div>
      ) : (
        <div className='detail-row'>
          <p className='detail-text'>승인됐어요. 키를 발급해 서버에 저장해 두세요.</p>
          <Button variant='primary' disabled={pending} onClick={handleRotate}>
            {pending ? '발급 중…' : '키 발급'}
          </Button>
        </div>
      )}
      {confirming && (
        <ConfirmPanel
          destructive
          message='재발급하면 지금 키는 바로 못 쓰고, 이 키로 붙어 있던 소켓은 끊겨요.'
          confirmLabel='키 재발급'
          pending={pending}
          onConfirm={handleRotate}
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
      {apiKey && (
        <OneTimeSecret message='API 키예요. 지금 한 번만 보여요.' value={apiKey} onDismiss={() => setApiKey(null)} />
      )}
    </section>
  );
}
