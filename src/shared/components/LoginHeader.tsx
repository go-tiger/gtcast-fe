import { type ReactNode, Suspense } from 'react';
import Logo from '@/shared/components/Logo';
import NavLink from '@/shared/components/NavLink';

export default function LoginHeader({ children }: { children?: ReactNode }) {
  return (
    <header className='site-header'>
      <div className='site-header-inner'>
        <Logo href='/login' />
        <div className='site-header-end'>
          <Suspense>
            <NavLink href='/docs'>문서</NavLink>
          </Suspense>
          {children}
        </div>
      </div>
    </header>
  );
}
