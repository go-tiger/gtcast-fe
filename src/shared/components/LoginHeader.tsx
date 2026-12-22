import { Suspense } from 'react';
import Logo from '@/shared/components/Logo';
import NavLink from '@/shared/components/NavLink';

export default function LoginHeader() {
  return (
    <header className='site-header'>
      <div className='site-header-inner'>
        <Logo href='/login' />
        <Suspense>
          <NavLink href='/docs'>문서</NavLink>
        </Suspense>
      </div>
    </header>
  );
}
