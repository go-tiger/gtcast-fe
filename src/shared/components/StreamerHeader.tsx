import Logo from '@/shared/components/Logo';

export default function StreamerHeader({ plain }: { plain?: boolean }) {
  return (
    <header className={plain ? 'site-header site-header-plain' : 'site-header'}>
      <div className='site-header-inner site-header-narrow'>
        <Logo href='/me' />
      </div>
    </header>
  );
}
