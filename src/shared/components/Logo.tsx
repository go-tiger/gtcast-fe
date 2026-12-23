import Link from 'next/link';
import { SITE_NAME } from '@/shared/lib/site';

export default function Logo({ href }: { href: string }) {
  return (
    <Link className='logo' translate='no' href={href} aria-label={`${SITE_NAME} 홈`}>
      {SITE_NAME}
    </Link>
  );
}
