import { EVENT_LABELS, type EventType } from '@/features/apps/lib/apps';
import { EVENT_SAMPLES } from '@/features/apps/lib/event-samples';
import CodeTabs from '@/shared/components/CodeTabs';

const TABS = (Object.keys(EVENT_LABELS) as EventType[]).map(type => ({
  id: type,
  label: EVENT_LABELS[type],
  code: EVENT_SAMPLES[type],
}));

export default function EventPanel() {
  return (
    <aside className='event-panel' aria-labelledby='event-panel'>
      <div className='event-panel-head'>
        <h2 id='event-panel'>이 앱이 받는 이벤트</h2>
        <p>소켓, 웹훅, REST 모두 같은 형식이에요.</p>
      </div>
      <CodeTabs label='이벤트 종류' tabs={TABS} />
      <div className='event-headers'>
        <h3>웹훅 요청 헤더</h3>
        <dl>
          <dt>X-Gtcast-Event-Id</dt>
          <dd>이벤트 id, 위 id와 같아요</dd>
          <dt>X-Gtcast-Timestamp</dt>
          <dd>보낸 시각, 유닉스 초</dd>
          <dt>X-Gtcast-Signature</dt>
          <dd>sha256=시크릿으로 만든 HMAC</dd>
        </dl>
      </div>
    </aside>
  );
}
