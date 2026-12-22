'use client';

import { useSearchParams } from 'next/navigation';
import StatusLine from '@/shared/components/StatusLine';

const NOTICES: Record<string, string> = {
  apps: '내 앱을 보려면 개발자로 로그인해 주세요',
  me: '연결 관리를 보려면 스트리머로 로그인해 주세요',
};

export default function FromNotice() {
  const from = useSearchParams().get('from') ?? '';
  if (!Object.hasOwn(NOTICES, from)) return null;
  return <StatusLine tone='accent'>{NOTICES[from]}</StatusLine>;
}
