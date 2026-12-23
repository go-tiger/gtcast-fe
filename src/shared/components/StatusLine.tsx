import type { ReactNode } from 'react';

type Props = {
  tone?: 'neutral' | 'accent';
  children: ReactNode;
};

export default function StatusLine({ tone = 'neutral', children }: Props) {
  return (
    <div className={children ? undefined : 'visually-hidden'} aria-live='polite'>
      {children && <p className={tone === 'accent' ? 'status-line status-line-accent' : 'status-line'}>{children}</p>}
    </div>
  );
}
