'use client';

import { useEffect, useState } from 'react';
import Button from '@/shared/components/Button';

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return <Button onClick={handleCopy}>{copied ? '복사했어요' : '복사'}</Button>;
}
