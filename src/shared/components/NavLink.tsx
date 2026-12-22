'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  href: string;
  children: string;
};

export default function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link className='nav' href={href} aria-current={current ? 'page' : undefined}>
      {children}
    </Link>
  );
}
