'use client';

import { useSearchParams } from 'next/navigation';
import StatusLine from '@/shared/components/StatusLine';

const NOTICES: Record<string, string> = {
  apps: '내 앱을 보려면 개발자로 로그인해 주세요',
  me: '연결 관리를 보려면 스트리머로 로그인해 주세요',
};

export default function FromNotice() {
  const searchParams = useSearchParams();
  if (searchParams.get('error') === 'github')
    return <StatusLine tone='error'>GitHub 로그인을 마치지 못했어요. 다시 시도해 주세요</StatusLine>;
  const from = searchParams.get('from') ?? '';
  if (!Object.hasOwn(NOTICES, from)) return null;
  return <StatusLine tone='accent'>{NOTICES[from]}</StatusLine>;
}
