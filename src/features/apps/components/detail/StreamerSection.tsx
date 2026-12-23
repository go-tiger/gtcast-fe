import type { AppStreamer } from '@/features/apps/lib/apps';
import Table, { type Column } from '@/shared/components/Table';
import { formatEvents, PLATFORM_LABELS } from '@/shared/lib/events';
import { formatDate } from '@/shared/lib/format';

const COLUMNS: Column<AppStreamer>[] = [
  { key: 'name', header: '스트리머', rowHeader: true, width: '30%', render: row => row.displayName },
  {
    key: 'platform',
    header: '플랫폼',
    width: '16%',
    render: row => [...new Set(row.accounts.map(account => PLATFORM_LABELS[account.platform]))].join(', '),
  },
  {
    key: 'events',
    header: '허용한 이벤트',
    width: '30%',
    render: row => formatEvents(row.events),
  },
  { key: 'granted', header: '허용한 날', width: '24%', numeric: true, render: row => formatDate(row.grantedAt) },
];

export default function StreamerSection({ streamers, count }: { streamers: AppStreamer[]; count: number }) {
  return (
    <section className='detail-section' aria-labelledby='section-streamers'>
      <div className='detail-section-head start'>
        <h2 id='section-streamers'>연결된 스트리머</h2>
        <span className='off'>{count}명</span>
      </div>
      {count > 0 ? (
        <Table columns={COLUMNS} rows={streamers} rowKey={row => row.id} minWidth={560} />
      ) : (
        <p className='detail-text'>아직 허용한 스트리머가 없어요. 위 연결 링크를 스트리머에게 보내 주세요.</p>
      )}
    </section>
  );
}
