'use client';

import { type FormEvent, useState } from 'react';
import { type AppDetail, updateWebhook } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import OneTimeSecret from '@/shared/components/OneTimeSecret';
import TextField from '@/shared/components/TextField';
import { ApiError } from '@/shared/lib/api';
import { useSecret } from '@/shared/lib/use-secret';

type Props = {
  app: AppDetail;
  onChanged: (webhookUrl: string | null) => void;
};

export default function WebhookSection({ app, onChanged }: Props) {
  const [draft, setDraft] = useState(app.webhookUrl ?? '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secret, setSecret] = useSecret<string>();
  const enabled = app.webhookUrl !== null;

  async function save(webhookUrl: string | null) {
    setPending(true);
    setError(null);
    try {
      const next = await updateWebhook(app.id, webhookUrl);
      setSecret(next.webhookSecret);
      setDraft(next.webhookUrl ?? '');
      onChanged(next.webhookUrl);
    } catch (failure) {
      const invalid = failure instanceof ApiError && failure.status === 400;
      setError(invalid ? 'https 주소만 받아요.' : '웹훅을 저장하지 못했어요. 다시 시도해 주세요.');
    } finally {
      setPending(false);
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
          type='url'
          inputMode='url'
          autoComplete='off'
          placeholder='https://'
          required
          mono
          value={draft}
          onChange={event => setDraft(event.target.value)}
          help='https 주소만 받아요. 저장하면 서명 확인용 시크릿이 한 번 보여요.'
          error={error}
          action={
            <>
              <Button type='submit' disabled={pending}>
                저장
              </Button>
              {enabled && (
                <Button variant='quiet' disabled={pending} onClick={() => save(null)}>
                  웹훅 끄기
                </Button>
              )}
            </>
          }
        />
      </form>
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
