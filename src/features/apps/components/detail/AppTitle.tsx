'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { type AppDetail, APP_NAME_MAX, renameApp } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import { formatDateLong } from '@/shared/lib/format';

type Props = {
  app: AppDetail;
  onRenamed: (name: string) => void;
};

export default function AppTitle({ app, onRenamed }: Props) {
  const [draft, setDraft] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const name = draft?.trim();
    if (!name) return;
    setPending(true);
    setFailed(false);
    try {
      await renameApp(app.id, name);
      onRenamed(name);
      setDraft(null);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className='detail-head'>
      <nav className='breadcrumb' aria-label='위치'>
        <Link href='/apps'>내 앱</Link> / {app.name}
      </nav>
      {draft === null ? (
        <div className='detail-title'>
          <h1 className='page-title'>{app.name}</h1>
          <Button variant='quiet' onClick={() => setDraft(app.name)}>
            이름 바꾸기
          </Button>
        </div>
      ) : (
        <form className='detail-rename' onSubmit={handleSubmit}>
          <label className='visually-hidden' htmlFor='rename'>
            앱 이름
          </label>
          <input
            id='rename'
            className='in'
            autoComplete='off'
            autoFocus
            required
            maxLength={APP_NAME_MAX}
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />
          <Button type='submit' disabled={pending}>
            저장
          </Button>
          <Button
            variant='quiet'
            onClick={() => {
              setDraft(null);
              setFailed(false);
            }}
          >
            취소
          </Button>
        </form>
      )}
      {failed && (
        <p className='field-error' role='alert'>
          이름을 바꾸지 못했어요. 다시 시도해 주세요.
        </p>
      )}
      <p className='detail-meta'>{formatDateLong(app.createdAt)}에 만든 앱</p>
    </div>
  );
}
