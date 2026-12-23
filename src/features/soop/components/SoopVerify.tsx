'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import type { SoopCheck, SoopFlow, SoopRequest } from '@/features/soop/lib/soop';
import Button from '@/shared/components/Button';
import CopyButton from '@/shared/components/CopyButton';
import StatusLine from '@/shared/components/StatusLine';
import TextField from '@/shared/components/TextField';
import { ApiError, errorMessage } from '@/shared/lib/api';

const POLL_MS = 3000;

type Props = {
  flow: SoopFlow;
  onVerified: () => void;
};

export default function SoopVerify({ flow, onVerified }: Props) {
  const [soopId, setSoopId] = useState('');
  const [request, setRequest] = useState<SoopRequest | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function issue() {
    setPending(true);
    setError(null);
    try {
      setRequest(await flow.create(soopId.trim().toLowerCase()));
    } catch (failure) {
      setError(errorMessage(failure, '코드를 받지 못했어요. 다시 시도해 주세요.'));
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (soopId.trim()) void issue();
  }

  return (
    <div className='soop-verify'>
      {request ? (
        <CodePanel key={request.id} request={request} flow={flow} onVerified={onVerified} onRetry={issue} />
      ) : (
        <form onSubmit={handleSubmit}>
          <TextField
            label='숲 아이디'
            name='soopId'
            autoComplete='off'
            spellCheck={false}
            autoCapitalize='none'
            required
            mono
            value={soopId}
            onChange={event => setSoopId(event.target.value)}
            error={error}
            action={
              <Button type='submit' disabled={pending}>
                {pending ? '받는 중…' : '코드 받기'}
              </Button>
            }
          />
        </form>
      )}
      {request && error && (
        <p className='field-error' role='alert'>
          {error}
        </p>
      )}
      <p className='field-help'>숲 연동은 숲 공식 API가 아니어서 예고 없이 멈출 수 있어요.</p>
    </div>
  );
}

type CodePanelProps = {
  request: SoopRequest;
  flow: SoopFlow;
  onVerified: () => void;
  onRetry: () => void;
};

function CodePanel({ request, flow, onVerified, onRetry }: CodePanelProps) {
  const [check, setCheck] = useState<SoopCheck>({
    status: 'pending',
    live: request.live,
    restricted: request.restricted,
  });
  const [left, setLeft] = useState(() => secondsLeft(request.expiresAt));
  const done = useRef(onVerified);

  useEffect(() => {
    done.current = onVerified;
  }, [onVerified]);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      let wait = POLL_MS;
      try {
        const next = await flow.check(request.id);
        if (!active) return;
        setCheck(next);
        if (next.status === 'verified') return done.current();
        if (next.status !== 'pending') return;
      } catch (failure) {
        if (!active) return;
        if (failure instanceof ApiError && failure.status === 404) {
          return setCheck(current => ({ ...current, status: 'expired' }));
        }
        if (failure instanceof ApiError && failure.retryAfter) wait = failure.retryAfter * 1000;
      }
      timer = setTimeout(poll, wait);
    }
    timer = setTimeout(poll, POLL_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [flow, request.id]);

  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsLeft(request.expiresAt)), 1000);
    return () => clearInterval(timer);
  }, [request.expiresAt]);

  if (check.status === 'expired' || check.status === 'failed') {
    return (
      <div className='soop-verify'>
        <StatusLine tone='error'>{check.status === 'failed' ? check.message : '코드가 만료됐어요'}</StatusLine>
        <Button onClick={onRetry}>다시 받기</Button>
      </div>
    );
  }

  const notice = check.restricted
    ? '공개 방송에서만 확인할 수 있어요'
    : check.live
      ? '방송에 연결됐어요. 이제 코드를 쳐 주세요'
      : '방송을 켜면 확인할 수 있어요';

  return (
    <div className='secret'>
      <div className='secret-row'>
        <code className='secret-value soop-code' translate='no'>
          {request.code}
        </code>
        <CopyButton value={request.code} />
      </div>
      <p className='soop-time'>
        남은 시간 {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
      </p>
      <StatusLine tone='accent'>{notice}</StatusLine>
      <ol className='soop-steps'>
        <li>숲에서 방송을 켜요</li>
        <li>내 숲 계정으로 내 채팅방에 이 코드를 쳐요</li>
        <li>확인되면 이 화면이 자동으로 바뀌어요</li>
      </ol>
      <p>이 화면에서 직접 받은 코드만 입력하세요.</p>
    </div>
  );
}

function secondsLeft(expiresAt: string): number {
  return Math.max(0, Math.round((new Date(expiresAt).getTime() - Date.now()) / 1000));
}
