import { type ReactNode, Suspense } from 'react';
import Logo from '@/shared/components/Logo';
import NavLink from '@/shared/components/NavLink';

export default function DeveloperHeader({ account }: { account: ReactNode }) {
  return (
    <header className='site-header'>
      <div className='site-header-inner'>
        <div className='site-header-start'>
          <Logo href='/apps' />
          <Suspense>
            <nav aria-label='주 메뉴'>
              <NavLink href='/apps'>내 앱</NavLink>
              <NavLink href='/docs'>문서</NavLink>
            </nav>
          </Suspense>
        </div>
        <div className='site-header-end'>{account}</div>
      </div>
    </header>
  );
}
