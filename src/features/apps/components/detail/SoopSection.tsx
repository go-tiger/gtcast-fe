'use client';

import { type FormEvent, useState } from 'react';
import { type AppDetail, APP_PURPOSE_MAX, APP_PURPOSE_MIN, requestSoop } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import TextArea from '@/shared/components/TextArea';
import { errorMessage } from '@/shared/lib/api';

type Props = {
  app: AppDetail;
  onRequested: (app: AppDetail) => void;
};

export default function SoopSection({ app, onRequested }: Props) {
  const [reason, setReason] = useState(app.soopReason ?? '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const open = app.soopAccess === 'none' || app.soopAccess === 'rejected';

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (reason.trim().length < APP_PURPOSE_MIN) return setError(`${APP_PURPOSE_MIN}자 이상 적어 주세요.`);
    setPending(true);
    setError(null);
    try {
      onRequested(await requestSoop(app.id, reason.trim()));
    } catch (failure) {
      setError(errorMessage(failure, '신청하지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setPending(false);
    }
  }

  return (
    <section className='detail-section' aria-labelledby='section-soop'>
      <h2 id='section-soop'>숲 사용</h2>
      {app.soopAccess === 'none' && (
        <p className='detail-text'>숲 이벤트는 비공식 연동이라 신청한 앱에만 보내요.</p>
      )}
      {app.soopAccess === 'requested' && (
        <>
          <p className='detail-text'>확인 중이에요.</p>
          <p className='detail-text purpose-cell'>{app.soopReason}</p>
        </>
      )}
      {app.soopAccess === 'approved' && <p className='detail-text'>숲 이벤트를 받고 있어요.</p>}
      {app.soopAccess === 'rejected' && <p className='detail-text failed wrap-any'>{app.soopNote}</p>}
      {open && (
        <form className='review-form' onSubmit={handleSubmit}>
          <TextArea
            label='사용 목적'
            name='soopReason'
            maxLength={APP_PURPOSE_MAX}
            value={reason}
            onChange={event => setReason(event.target.value)}
            error={error}
          />
          <div className='review-actions'>
            <Button type='submit' disabled={pending}>
              {pending ? '신청 중…' : app.soopAccess === 'rejected' ? '다시 신청' : '숲 사용 신청'}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
