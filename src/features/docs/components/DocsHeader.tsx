'use client';

import { useEffect, useState } from 'react';
import DeveloperAccount from '@/features/auth/components/DeveloperAccount';
import { fetchDeveloper } from '@/features/auth/lib/developer';
import Button from '@/shared/components/Button';
import DeveloperHeader from '@/shared/components/DeveloperHeader';
import LoginHeader from '@/shared/components/LoginHeader';

export default function DocsHeader() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetchDeveloper(null)
      .then(() => {
        if (active) setSignedIn(true);
      })
      .catch(() => {
        if (active) setSignedIn(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (signedIn) return <DeveloperHeader account={<DeveloperAccount />} />;

  return (
    <LoginHeader>
      {signedIn === false && (
        <Button variant='quiet' href='/login'>
          로그인
        </Button>
      )}
    </LoginHeader>
  );
}
