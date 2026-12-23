'use client';

import { type KeyboardEvent, useEffect, useLayoutEffect, useRef } from 'react';
import Button from '@/shared/components/Button';

type Props = {
  tone?: 'default' | 'danger';
  destructive?: boolean;
  message: string;
  confirmLabel: string;
  pending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmPanel({
  tone = 'default',
  destructive = tone === 'danger',
  message,
  confirmLabel,
  pending,
  onConfirm,
  onCancel,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !panel?.contains(active)) openerRef.current ??= active;
    return () => {
      queueMicrotask(() => {
        const lost = !document.activeElement || document.activeElement === document.body;
        if (!panel?.isConnected && lost && openerRef.current?.isConnected) openerRef.current.focus();
      });
    };
  }, []);

  useEffect(() => {
    if (pending) return;
    const active = document.activeElement;
    if (panelRef.current?.contains(active) && active !== document.body) return;
    (destructive ? cancelRef : confirmRef).current?.focus();
  }, [pending, destructive]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' && !pending) onCancel();
  }

  return (
    <div
      ref={panelRef}
      className={tone === 'danger' ? 'confirm confirm-danger' : 'confirm'}
      role='alert'
      onKeyDown={handleKeyDown}
    >
      <p>{message}</p>
      <div className='confirm-actions'>
        <Button
          ref={confirmRef}
          variant={tone === 'danger' ? 'danger' : 'default'}
          disabled={pending}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
        <Button ref={cancelRef} variant='quiet' disabled={pending} onClick={onCancel}>
          취소
        </Button>
      </div>
    </div>
  );
}
