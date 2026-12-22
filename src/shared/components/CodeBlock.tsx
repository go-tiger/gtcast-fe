import type { ReactNode } from 'react';

export default function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre className='code'>
      <code>{children}</code>
    </pre>
  );
}
