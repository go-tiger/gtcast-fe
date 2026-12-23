import type { ReactNode } from 'react';

type Props = {
  tone?: 'neutral' | 'accent' | 'error';
  children: ReactNode;
};

export default function StatusLine({ tone = 'neutral', children }: Props) {
  return (
    <div className={children ? undefined : 'visually-hidden'} aria-live='polite'>
      {children && <p className={tone === 'neutral' ? 'status-line' : `status-line status-line-${tone}`}>{children}</p>}
    </div>
  );
}
