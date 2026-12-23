'use client';

import { useEffect, useState } from 'react';
import Button from '@/shared/components/Button';

export default function CopyButton({ value }: { value: string }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null);
  const message = result === 'copied' ? '복사했어요' : result === 'failed' ? '복사하지 못했어요' : '';

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 2000);
    return () => clearTimeout(timer);
  }, [result]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <>
      <Button onClick={handleCopy}>{message || '복사'}</Button>
      <span className='visually-hidden' aria-live='polite'>
        {message}
      </span>
    </>
  );
}
