'use client';

import { useRouter } from 'next/navigation';
import SoopVerify from '@/features/soop/components/SoopVerify';
import { SOOP_LOGIN_FLOW } from '@/features/soop/lib/soop';

export default function SoopLogin() {
  const router = useRouter();
  return <SoopVerify flow={SOOP_LOGIN_FLOW} onVerified={() => router.replace('/me')} />;
}
