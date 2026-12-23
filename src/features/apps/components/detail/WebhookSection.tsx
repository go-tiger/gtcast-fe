'use client';

import { type FormEvent, useRef, useState } from 'react';
import { type AppDetail, rotateWebhookSecret, updateWebhook } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';
import OneTimeSecret from '@/shared/components/OneTimeSecret';
import TextField from '@/shared/components/TextField';
import { ApiError, errorMessage } from '@/shared/lib/api';
import { useSecret } from '@/shared/lib/use-secret';

type Props = {
  app: AppDetail;
  onChanged: (webhookUrl: string | null) => void;
};

export default function WebhookSection({ app, onChanged }: Props) {
  const [draft, setDraft] = useState(app.webhookUrl ?? '');
  const [pending, setPending] = useState<'save' | 'off' | 'rotate' | null>(null);
  const [confirming, setConfirming] = useState<'off' | 'rotate' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [secret, setSecret] = useSecret<string>();
  const inputRef = useRef<HTMLInputElement>(null);
  const enabled = app.webhookUrl !== null;

  async function save(webhookUrl: string | null) {
    setPending(webhookUrl === null ? 'off' : 'save');
    setError(null);
    try {
      const next = await updateWebhook(app.id, webhookUrl);
      if (next.webhookSecret) setSecret(next.webhookSecret);
      if (next.webhookUrl === null) {
        setSecret(null);
        inputRef.current?.focus();
      }
      setDraft(next.webhookUrl ?? '');
      onChanged(next.webhookUrl);
    } catch (failure) {
      const invalid = failure instanceof ApiError && failure.status === 400;
      setError(invalid ? 'https 주소만 받아요.' : errorMessage(failure, '웹훅을 저장하지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setConfirming(null);
      setPending(null);
    }
  }

  async function rotate() {
    setPending('rotate');
    setError(null);
    try {
      setSecret((await rotateWebhookSecret(app.id)).webhookSecret);
    } catch (failure) {
      setError(errorMessage(failure, '시크릿을 재발급하지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setConfirming(null);
      setPending(null);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (draft.trim()) void save(draft.trim());
  }

  return (
    <section className='detail-section' aria-labelledby='section-hook'>
      <div className='detail-section-head'>
        <h2 id='section-hook'>웹훅</h2>
        <span className={enabled ? 'on' : 'off'}>{enabled ? '켜짐' : '꺼짐'}</span>
      </div>
      <form onSubmit={handleSubmit}>
        <TextField
          label='받을 주소'
          ref={inputRef}
          name='webhookUrl'
          spellCheck={false}
          type='url'
          inputMode='url'
          autoComplete='off'
          placeholder='https://'
          required
          mono
          value={draft}
          onChange={event => setDraft(event.target.value)}
          help='https 주소만 받아요. 처음 켤 때 서명 확인용 시크릿이 한 번 보여요.'
          error={error}
          action={
            <>
              <Button type='submit' disabled={pending !== null}>
                {pending === 'save' ? '저장 중…' : '저장'}
              </Button>
              {enabled && (
                <>
                  <Button disabled={pending !== null} onClick={() => setConfirming('rotate')}>
                    {pending === 'rotate' ? '재발급 중…' : '시크릿 재발급'}
                  </Button>
                  <Button variant='quiet' disabled={pending !== null} onClick={() => setConfirming('off')}>
                    {pending === 'off' ? '끄는 중…' : '웹훅 끄기'}
                  </Button>
                </>
              )}
            </>
          }
        />
      </form>
      {confirming === 'off' && (
        <ConfirmPanel
          key='off'
          destructive
          message='웹훅을 끌까요? 끄면 시크릿이 사라지고, 다시 켜면 새 시크릿을 받아요.'
          confirmLabel='웹훅 끄기'
          pending={pending !== null}
          onConfirm={() => save(null)}
          onCancel={() => setConfirming(null)}
        />
      )}
      {confirming === 'rotate' && (
        <ConfirmPanel
          key='rotate'
          destructive
          message='시크릿을 재발급할까요? 지금 시크릿은 바로 못 쓰고, 받는 쪽 서명 확인도 새 시크릿으로 바꿔야 해요.'
          confirmLabel='시크릿 재발급'
          pending={pending !== null}
          onConfirm={rotate}
          onCancel={() => setConfirming(null)}
        />
      )}
      {secret && (
        <OneTimeSecret
          message='웹훅 시크릿이에요. 지금 한 번만 보여요. 요청의 X-Gtcast-Signature를 이 값으로 확인하세요.'
          value={secret}
          onDismiss={() => setSecret(null)}
        />
      )}
    </section>
  );
}
