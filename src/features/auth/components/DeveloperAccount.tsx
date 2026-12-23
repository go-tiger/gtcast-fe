'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { type Developer, fetchDeveloper, logoutDeveloper } from '@/features/auth/lib/developer';
import Button from '@/shared/components/Button';
import NavLink from '@/shared/components/NavLink';

export default function DeveloperAccount() {
  const router = useRouter();
  const [developer, setDeveloper] = useState<Developer | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchDeveloper()
      .then(next => {
        if (active) setDeveloper(next);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    setLeaving(true);
    setFailed(false);
    try {
      await logoutDeveloper();
      router.replace('/login');
    } catch {
      setFailed(true);
      setLeaving(false);
    }
  }

  if (!developer) return null;

  const displayName = developer.name || developer.githubLogin;

  return (
    <>
      {developer.isAdmin && <NavLink href='/admin'>운영</NavLink>}
      <span className='account-name' title={displayName}>{displayName}</span>
      {failed && (
        <span className='account-name' role='alert'>
          로그아웃하지 못했어요
        </span>
      )}
      <Button variant='quiet' disabled={leaving} onClick={handleLogout}>
        로그아웃
      </Button>
    </>
  );
}
