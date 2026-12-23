'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import SoopVerify from '@/features/soop/components/SoopVerify';
import { SOOP_LINK_FLOW } from '@/features/soop/lib/soop';
import AccountRow from '@/features/streamer/components/AccountRow';
import { CHZZK_LINK_URL, type StreamerAccountInfo } from '@/features/streamer/lib/streamer';
import Button from '@/shared/components/Button';
import StatusLine from '@/shared/components/StatusLine';

const LINK_ERRORS: Record<string, string> = {
  owned: '이 계정은 다른 GT Cast 스트리머 계정에 연결돼 있어요. 그 계정에서 먼저 연결을 해제해 주세요',
  session: '로그인이 바뀌어서 연결하지 못했어요. 다시 시도해 주세요',
  linked: '이미 연결된 플랫폼이에요. 먼저 연결을 해제해 주세요',
  failed: '플랫폼을 연결하지 못했어요. 다시 시도해 주세요',
};

type Props = {
  accounts: StreamerAccountInfo[];
  onRemoved: (id: string) => void;
  onLinked: () => void;
};

export default function PlatformSection({ accounts, onRemoved, onLinked }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [linked] = useState(() => searchParams.get('linked') === 'chzzk');
  const [failure] = useState(() =>
    searchParams.get('error') === 'link' ? (LINK_ERRORS[searchParams.get('code') ?? ''] ?? LINK_ERRORS.failed) : null
  );
  const [removed, setRemoved] = useState<string | null>(null);
  const hasChzzk = accounts.some(account => account.platform === 'chzzk');
  const hasSoop = accounts.some(account => account.platform === 'soop');
  const [addingSoop, setAddingSoop] = useState(false);
  const [soopLinked, setSoopLinked] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (searchParams.size > 0) router.replace('/me', { scroll: false });
  }, [router, searchParams]);

  return (
    <section className='me-section' aria-labelledby='accounts'>
      <div className='me-section-head'>
        <h2 id='accounts' ref={headingRef} tabIndex={-1}>
          연결된 플랫폼
        </h2>
        <span>{accounts.length}개</span>
      </div>
      <p className='page-lead'>허용한 앱은 여기 연결된 플랫폼의 이벤트를 받아요. 숲 이벤트는 승인된 앱만 받아요.</p>
      <StatusLine tone={failure && !soopLinked ? 'error' : 'accent'}>
        {soopLinked ? '숲 계정을 연결했어요.' : (failure ?? (linked ? '치지직 계정을 연결했어요.' : null))}
      </StatusLine>
      <StatusLine>{removed}</StatusLine>
      <ul className='grants'>
        {accounts.map(account => (
          <AccountRow
            key={account.id}
            account={account}
            last={accounts.length === 1}
            onRemoved={() => {
              headingRef.current?.focus();
              onRemoved(account.id);
              setSoopLinked(false);
              setRemoved(`${account.channelName} 채널 연결을 해제했어요.`);
            }}
          />
        ))}
      </ul>
      {accounts.length === 1 && <p className='field-help'>마지막 플랫폼은 연결을 해제할 수 없어요.</p>}
      <h3 className='platform-add-title'>플랫폼 추가</h3>
      <div className='platform-add'>
        {hasChzzk ? <Button variant='chzzk' disabled>
            치지직 연결됨
          </Button> : <Button variant='chzzk' href={CHZZK_LINK_URL}>치지직</Button>}
        {hasSoop ? (
          <Button variant='soop' disabled>
            숲 연결됨
          </Button>
        ) : (
          <Button variant='soop' aria-expanded={addingSoop} onClick={() => setAddingSoop(value => !value)}>
            숲
          </Button>
        )}
        <Button variant='cime' disabled>
          씨미 준비 중
        </Button>
      </div>
      {addingSoop && !hasSoop && (
        <SoopVerify
          flow={SOOP_LINK_FLOW}
          onVerified={() => {
            setAddingSoop(false);
            setSoopLinked(true);
            setRemoved(null);
            headingRef.current?.focus();
            onLinked();
          }}
        />
      )}
    </section>
  );
}
