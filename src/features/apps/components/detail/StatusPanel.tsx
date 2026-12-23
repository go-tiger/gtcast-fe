'use client';

import { type FormEvent, useState } from 'react';
import { type AppDetail, APP_PURPOSE_MAX, APP_PURPOSE_MIN, updatePurpose } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import TextArea from '@/shared/components/TextArea';
import { errorMessage } from '@/shared/lib/api';

type Props = {
  app: AppDetail;
  onResubmitted: (app: AppDetail) => void;
};

export default function StatusPanel({ app, onResubmitted }: Props) {
  if (app.status === 'approved') return null;

  if (app.status === 'pending') {
    return (
      <div className='status-panel'>
        <h2>심사 중이에요</h2>
        <p className='wrap-any'>{app.purpose}</p>
      </div>
    );
  }

  if (app.status === 'suspended') {
    return (
      <div className='status-panel status-panel-error'>
        <h2>정지된 앱이에요</h2>
        <p className='wrap-any'>{app.reviewNote}</p>
        <p>해제가 필요하면 GT Cast 운영자에게 문의해 주세요.</p>
      </div>
    );
  }

  return <Rejected app={app} onResubmitted={onResubmitted} />;
}

function Rejected({ app, onResubmitted }: Props) {
  const [purpose, setPurpose] = useState(app.purpose);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (purpose.trim().length < APP_PURPOSE_MIN) return setError(`${APP_PURPOSE_MIN}자 이상 적어 주세요.`);
    setPending(true);
    setError(null);
    try {
      onResubmitted(await updatePurpose(app.id, purpose.trim()));
    } catch (failure) {
      setError(errorMessage(failure, '다시 신청하지 못했어요. 다시 시도해 주세요.'));
      setPending(false);
    }
  }

  return (
    <form className='status-panel status-panel-error' onSubmit={handleSubmit}>
      <h2>거절됐어요</h2>
      <p className='wrap-any'>{app.reviewNote}</p>
      <TextArea
        label='만드는 목적'
        name='appPurpose'
        maxLength={APP_PURPOSE_MAX}
        value={purpose}
        onChange={event => setPurpose(event.target.value)}
        help='고쳐서 저장하면 다시 신청돼요.'
        error={error}
      />
      <Button type='submit' disabled={pending}>
        {pending ? '신청 중…' : '저장하고 다시 신청'}
      </Button>
    </form>
  );
}
