'use client';

import { useState } from 'react';
import CodeBlock from '@/shared/components/CodeBlock';

type Props = {
  label: string;
  tabs: { id: string; label: string; code: string }[];
  copyable?: boolean;
};

export default function CodeTabs({ label, tabs, copyable }: Props) {
  const [selectedId, setSelectedId] = useState(tabs[0]?.id);
  const selected = tabs.find(tab => tab.id === selectedId) ?? tabs[0];

  return (
    <div className='code-tabs'>
      <div className='tab-tray' role='group' aria-label={label}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            type='button'
            className='tab'
            aria-pressed={tab === selected}
            onClick={() => setSelectedId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock copyValue={copyable ? selected?.code : undefined}>{selected?.code}</CodeBlock>
    </div>
  );
}
