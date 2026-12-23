'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { logoutStreamer } from '@/features/streamer/lib/streamer';
import Button from '@/shared/components/Button';

export default function StreamerAccount({ channelName }: { channelName: string }) {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleLogout() {
    setLeaving(true);
    setFailed(false);
    try {
      await logoutStreamer();
      router.replace('/login');
    } catch {
      setFailed(true);
    } finally {
      setLeaving(false);
    }
  }

  return (
    <>
      <span className='account-name' title={channelName}>{channelName}</span>
      {failed && (
        <span className='account-name' role='alert'>
          로그아웃하지 못했어요
        </span>
      )}
      <Button variant='quiet' disabled={leaving} onClick={handleLogout}>
        로그아웃
      </Button>
    </>
  );
}
