import type { ReactNode } from 'react';

type Props = {
  tone?: 'neutral' | 'accent';
  children: ReactNode;
};

export default function StatusLine({ tone = 'neutral', children }: Props) {
  return (
    <p className={tone === 'accent' ? 'status-line status-line-accent' : 'status-line'} role='status'>
      {children}
    </p>
  );
}
