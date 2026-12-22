'use client';

import { useState } from 'react';
import Button from '@/shared/components/Button';

type Props = {
  message: string;
  value: string;
  onDismiss: () => void;
};

export default function OneTimeSecret({ message, value, onDismiss }: Props) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
    } catch {
      setCopiedValue(null);
    }
  }

  return (
    <div className='secret'>
      <p>{message}</p>
      <div className='secret-row'>
        <code className='secret-value'>{value}</code>
        <Button onClick={handleCopy}>{copiedValue === value ? '복사했어요' : '복사'}</Button>
        <Button variant='quiet' onClick={onDismiss}>
          저장했어요
        </Button>
      </div>
    </div>
  );
}
