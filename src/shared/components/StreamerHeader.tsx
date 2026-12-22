import type { ReactNode } from 'react';
import Logo from '@/shared/components/Logo';

type Props = {
  variant?: 'me' | 'connect';
  children?: ReactNode;
};

export default function StreamerHeader({ variant = 'me', children }: Props) {
  const connect = variant === 'connect';

  return (
    <header className={connect ? 'site-header site-header-plain' : 'site-header'}>
      <div className={connect ? 'site-header-inner' : 'site-header-inner site-header-narrow'}>
        <Logo href='/me' />
        <div className='site-header-end'>{children}</div>
      </div>
    </header>
  );
}
