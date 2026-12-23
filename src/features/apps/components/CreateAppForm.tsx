'use client';

import { type FormEvent, useRef, useState } from 'react';
import { APP_NAME_MAX, APP_PURPOSE_MAX, APP_PURPOSE_MIN, createApp } from '@/features/apps/lib/apps';
import { errorMessage } from '@/shared/lib/api';
import Button from '@/shared/components/Button';
import TextArea from '@/shared/components/TextArea';
import TextField from '@/shared/components/TextField';

type Props = {
  onCreated: () => void;
  onCancel: () => void;
};

export default function CreateAppForm({ onCreated, onCancel }: Props) {
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [purposeError, setPurposeError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const purposeRef = useRef<HTMLTextAreaElement>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      inputRef.current?.focus();
      return setError('앱 이름을 적어 주세요.');
    }
    if (purpose.trim().length < APP_PURPOSE_MIN) {
      purposeRef.current?.focus();
      return setPurposeError(`${APP_PURPOSE_MIN}자 이상 적어 주세요.`);
    }
    setPending(true);
    setError(null);
    setPurposeError(null);
    try {
      await createApp(name.trim(), purpose.trim());
      onCreated();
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
      <TextArea
        label='만드는 목적'
        ref={purposeRef}
        name='appPurpose'
        placeholder='무엇을 만드는지, 어디에 쓰는지 적어 주세요…'
        maxLength={APP_PURPOSE_MAX}
        value={purpose}
        onChange={event => setPurpose(event.target.value)}
        help='운영자가 이 내용으로 심사해요.'
        error={purposeError}
      />
      <div className='create-actions'>
        <Button type='submit' disabled={pending}>
          {pending ? '신청 중…' : '신청하기'}
        </Button>
        <Button variant='quiet' onClick={onCancel}>
          취소
        </Button>
      </div>
    </form>
  );
}
