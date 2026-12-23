'use client';

import { useState } from 'react';
import { errorMessage } from '@/shared/lib/api';
import { type AppDetail, deleteApp } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import ConfirmPanel from '@/shared/components/ConfirmPanel';

type Props = {
  app: AppDetail;
  streamerCount: number;
  onDeleted: () => void;
};

export default function DeleteSection({ app, streamerCount, onDeleted }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  async function handleDelete() {
    setPending(true);
    setFailed(null);
    try {
      await deleteApp(app.id);
      onDeleted();
    } catch (failure) {
      setFailed(errorMessage(failure, '앱을 지우지 못했어요. 다시 시도해 주세요.'));
      setPending(false);
    }
  }

  return (
    <section className='detail-section' aria-labelledby='section-delete'>
      <h2 id='section-delete'>앱 지우기</h2>
      <div className='detail-row'>
        <p className='detail-text'>지우면 API 키, 웹훅, 연결 링크를 더 쓸 수 없고 스트리머 허용도 함께 사라져요.</p>
        <Button variant='danger' onClick={() => setConfirming(true)}>
          앱 지우기
        </Button>
      </div>
      {confirming && (
        <ConfirmPanel
          tone='danger'
          message={`${app.name} 앱을 지울까요? 연결된 스트리머 ${streamerCount}명의 허용도 끊겨요.`}
          confirmLabel='지우기'
          pending={pending}
          onConfirm={handleDelete}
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
    </section>
  );
}
