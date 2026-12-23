'use client';

import { useState } from 'react';
import DeliveryList from '@/features/apps/components/detail/DeliveryList';
import { DELIVERY_FILTERS, type DeliveryFilter } from '@/features/apps/lib/deliveries';
import Button from '@/shared/components/Button';

export default function DeliverySection({ appId, enabled }: { appId: string; enabled: boolean }) {
  const [filter, setFilter] = useState<DeliveryFilter>(DELIVERY_FILTERS[0]);
  const [version, setVersion] = useState(0);

  return (
    <section className='detail-section' aria-labelledby='section-deliveries'>
      <div className='detail-section-head'>
        <h2 id='section-deliveries'>웹훅 전송 기록</h2>
        <Button variant='quiet' onClick={() => setVersion(value => value + 1)}>
          새로고침
        </Button>
      </div>
      <div className='filter-group' role='group' aria-label='상태'>
        {DELIVERY_FILTERS.map(option => (
          <Button key={option.key} aria-pressed={filter.key === option.key} onClick={() => setFilter(option)}>
            {option.label}
          </Button>
        ))}
      </div>
      <DeliveryList key={`${filter.key}:${version}`} appId={appId} enabled={enabled} filter={filter} />
    </section>
  );
}
