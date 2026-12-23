'use client';

import { type FormEvent, useRef, useState } from 'react';
import { APP_NAME_MAX, createApp } from '@/features/apps/lib/apps';
import { errorMessage } from '@/shared/lib/api';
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

  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      inputRef.current?.focus();
      return setError('앱 이름을 적어 주세요.');
    }
    setPending(true);
    setError(null);
    try {
      onCreated(await createApp(name.trim()));
    } catch (failure) {
      setError(errorMessage(failure, '앱을 만들지 못했어요. 다시 시도해 주세요.'));
      inputRef.current?.focus();
      setPending(false);
    }
  }

  return (
    <form className='create-form' onSubmit={handleSubmit}>
      <TextField
        label='앱 이름'
        ref={inputRef}
        name='appName'
        spellCheck={false}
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
          {pending ? '만드는 중…' : '만들기'}
        </Button>
        <Button variant='quiet' onClick={onCancel}>
          취소
        </Button>
      </div>
    </form>
  );
}
