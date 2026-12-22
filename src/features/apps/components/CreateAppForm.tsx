'use client';

import { type FormEvent, useState } from 'react';
import { APP_NAME_MAX, createApp } from '@/features/apps/lib/apps';
import { ApiError } from '@/shared/lib/api';
import Button from '@/shared/components/Button';
import TextField from '@/shared/components/TextField';

type Props = {
  onCreated: (app: { name: string; apiKey: string }) => void;
  onCancel: () => void;
};

export default function CreateAppForm({ onCreated, onCancel }: Props) {
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return setError('앱 이름을 적어 주세요.');
    setPending(true);
    setError(null);
    try {
      onCreated(await createApp(name.trim()));
    } catch (failure) {
      const limited = failure instanceof ApiError && failure.status === 400;
      setError(limited ? failure.message : '앱을 만들지 못했어요. 다시 시도해 주세요.');
      setPending(false);
    }
  }

  return (
    <form className='create-form' onSubmit={handleSubmit}>
      <TextField
        label='앱 이름'
        placeholder='예: 방송 알리미 봇'
        autoComplete='off'
        autoFocus
        maxLength={APP_NAME_MAX}
        value={name}
        onChange={event => setName(event.target.value)}
        help='스트리머가 허용 화면에서 이 이름을 봐요.'
        error={error}
      />
      <div className='create-actions'>
        <Button type='submit' disabled={pending}>
          만들기
        </Button>
        <Button variant='quiet' onClick={onCancel}>
          취소
        </Button>
      </div>
    </form>
  );
}
