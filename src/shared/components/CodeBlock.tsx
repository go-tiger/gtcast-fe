import type { ReactNode } from 'react';
import CopyButton from '@/shared/components/CopyButton';

type Props = {
  children: ReactNode;
  copyValue?: string;
};

export default function CodeBlock({ children, copyValue }: Props) {
  const block = (
    <pre className='code' translate='no'>
      <code>{children}</code>
    </pre>
  );
  if (copyValue === undefined) return block;

  return (
    <div className='code-box'>
      <div className='code-box-bar'>
        <CopyButton key={copyValue} value={copyValue} />
      </div>
      {block}
    </div>
  );
}
