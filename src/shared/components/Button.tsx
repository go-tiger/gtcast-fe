import Link from 'next/link';
import type { ComponentProps } from 'react';

type Look = {
  variant?: 'default' | 'primary' | 'quiet' | 'danger' | 'chzzk' | 'soop' | 'cime';
  size?: 'default' | 'large';
};

type Props = Look &
  (({ href: string } & Omit<ComponentProps<'a'>, 'href'>) | ({ href?: undefined } & ComponentProps<'button'>));

const VARIANTS = { default: '', primary: 'p', quiet: 'q', danger: 'd', chzzk: 'chzzk', soop: 'soop', cime: 'cime' };

function classes({ variant = 'default', size = 'default' }: Look, className?: string): string {
  return ['key', VARIANTS[variant], size === 'large' && 'lg', className].filter(Boolean).join(' ');
}

export default function Button(props: Props) {
  if (props.href !== undefined) {
    const { variant, size, className, href, ...rest } = props;
    const linkClass = classes({ variant, size }, className);
    if (href.startsWith('/')) return <Link {...rest} className={linkClass} href={href} />;
    return <a {...rest} className={linkClass} href={href} />;
  }
  const { variant, size, className, type = 'button', ...rest } = props;
  return <button {...rest} type={type} className={classes({ variant, size }, className)} />;
}
