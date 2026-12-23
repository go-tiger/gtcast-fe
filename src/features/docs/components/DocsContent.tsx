import Link from 'next/link';
import DocTable from '@/features/docs/components/DocTable';
import HighlightedCode from '@/features/docs/components/HighlightedCode';
import {
  CURL_EXAMPLE,
  GO_USER_AGENT_EXAMPLE,
  PYTHON_USER_AGENT_EXAMPLE,
  SIGNATURE_EXAMPLE,
  SOCKET_EXAMPLE,
  STREAMERS_EXAMPLE,
} from '@/features/docs/lib/code-examples';
import CodeTabs from '@/shared/components/CodeTabs';
import { EVENT_TABS, SOOP_EVENT_TABS } from '@/shared/lib/event-samples';

const SECTIONS = [
  ['start', '시작하기'],
  ['socket', '소켓'],
  ['cast-event', 'cast-event 형식'],
  ['soop', '숲 이벤트'],
  ['webhook', '웹훅'],
  ['rest', 'REST'],
];

export default function DocsContent() {
  return (
    <main id='main' tabIndex={-1} className='page page-docs'>
      <div className='docs-intro'>
        <h1 className='page-title'>개발자 문서</h1>
        <p>
          치지직 방송의 채팅, 후원, 구독을 <span translate='no'>cast-event</span> 하나의 형식으로 받아요. 소켓, 웹훅, REST 어느 쪽으로 받아도 형식과
          id는 같아요.
        </p>
        <nav className='docs-toc' aria-label='문서 목차'>
          {SECTIONS.map(([id, label]) => (
            <a key={id} className='nav' href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <section id='start' className='docs-section' aria-labelledby='d-start'>
        <h2 id='d-start'>시작하기</h2>
        <ol className='docs-steps'>
          <li>
            <span>1. 앱 만들기</span>
            <p>
              <Link href='/apps'>내 앱</Link>에서 이름과 만드는 목적을 적어 신청해요.
            </p>
          </li>
          <li>
            <span>2. 심사 받기</span>
            <p>운영자가 확인해 승인하거나 거절해요. 거절되면 목적을 고쳐 다시 신청할 수 있어요.</p>
          </li>
          <li>
            <span>3. 키 발급</span>
            <p>승인되면 앱 상세에서 API 키를 발급해요. 한 번만 보이니 서버 환경 변수에 저장해 두세요.</p>
          </li>
          <li>
            <span>4. 스트리머 허용 받기</span>
            <p>앱 상세의 연결 링크를 스트리머에게 보내요. 스트리머가 치지직으로 로그인해 허용하면 연결돼요.</p>
          </li>
          <li>
            <span>5. 이벤트 받기</span>
            <p>소켓으로 실시간으로 받거나, 웹훅 주소를 등록하거나, REST로 지난 이벤트를 조회해요.</p>
          </li>
        </ol>
        <h3>User-Agent를 지정해 주세요</h3>
        <p>
          User-Agent가 없거나 python-requests, Go-http-client 같은 기본값이면 서버가 응답 없이 연결을 끊어요.
          my-app/1.0처럼 앱 이름을 넣어 주세요.
        </p>
        <HighlightedCode code={PYTHON_USER_AGENT_EXAMPLE} />
        <HighlightedCode code={GO_USER_AGENT_EXAMPLE} />
      </section>

      <section id='socket' className='docs-section' aria-labelledby='d-socket'>
        <h2 id='d-socket'>소켓으로 받기</h2>
        <p>
          Socket.IO로 붙을 때 auth에 API 키를 넣어요. 키가 틀리면 바로 끊겨요. 허용받은 스트리머의 허용한 종류만 구독할
          수 있어요.
        </p>
        <p>
          지원하는 클라이언트: Node, 브라우저는 socket.io-client 3.x 이상(4.x 권장), Python은 python-socketio 5.x
          이상이에요. socket.io-client 2.x로는 연결되지 않아요.
        </p>
        <HighlightedCode code={SOCKET_EXAMPLE} />
        <DocTable
          head={['메시지', '설명']}
          widths={['28%', '72%']}
          rows={[
            [
              'subscribe',
              '{ streamerId, events }로 구독해요. 허용 안 된 스트리머나 종류면 exception 이벤트로 { message }가 와요.',
            ],
            ['unsubscribe', '같은 모양으로 구독을 풀어요.'],
            ['chat, donation, subscription', '구독한 종류의 cast-event가 이 이름으로 와요.'],
            ['revoked', '스트리머가 허용을 끊으면 와요. 그 스트리머의 구독은 모두 풀려요.'],
          ]}
        />
        <p className='docs-note'>API 키를 재발급하거나 앱을 지우면 그 키로 붙은 소켓은 끊겨요.</p>
      </section>

      <section id='cast-event' className='docs-section' aria-labelledby='d-event'>
        <h2 id='d-event'>
          <span translate='no'>cast-event</span> 형식
        </h2>
        <div className='docs-columns'>
          <div className='docs-fields'>
            <DocTable
              head={['필드', '종류', '설명']}
              widths={['28%', '22%', '50%']}
              rows={[
                ['id', '공통', '이벤트 id. 소켓, 웹훅, REST가 같은 값이에요'],
                ['platform', '공통', 'chzzk 또는 soop'],
                ['streamerId', '공통', 'GT Cast의 스트리머 id'],
                ['type', '공통', 'chat, donation, subscription'],
                ['at', '공통', '일어난 시각, ISO 문자열'],
                ['nickname', '모두', '보낸 시청자 닉네임'],
                ['message', 'chat, donation', '채팅이나 후원 메시지'],
                ['userRole', 'chat', '채팅한 사람의 역할'],
                ['amount', 'donation', '후원 크기(숫자). 단위는 unit을 보세요'],
                ['unit', 'donation', 'KRW(치지직, 원), BALLOON(숲 별풍선, 영상풍선), ADBALLOON(숲 애드벌룬류)'],
                [
                  'donationType',
                  'donation',
                  '치지직은 CHAT, VIDEO. 숲은 BALLOON, ADBALLOON, VIDEO_BALLOON, STATION_ADBALLOON',
                ],
                ['tierNo, tierName, month', 'subscription', '구독 등급과 개월 수. 숲은 tierName이 null이고 month를 모르면 null'],
              ]}
            />
          </div>
          <div className='docs-samples'>
            <CodeTabs label='예시 종류' tabs={[...EVENT_TABS, ...SOOP_EVENT_TABS]} copyable />
          </div>
        </div>
      </section>

      <section id='soop' className='docs-section' aria-labelledby='d-soop'>
        <h2 id='d-soop'>숲 이벤트</h2>
        <p>
          숲 연동은 숲 공식 API가 아니어서 예고 없이 멈출 수 있어요. 숲 이벤트는 앱 상세에서 숲 사용을 신청해 승인된 앱에만 가요.
        </p>
        <p>
          별풍선과 애드벌룬의 amount는 원이 아니라 개수예요. unit으로 구분하세요. 숲의 subscription은 결제가 아니라 시청자가 보내는 구독
          세리머니예요.
        </p>
      </section>

      <section id='webhook' className='docs-section' aria-labelledby='d-hook'>
        <h2 id='d-hook'>웹훅으로 받기</h2>
        <p>
          앱 상세에서 https 주소를 등록하면 이벤트마다 <span translate='no'>cast-event</span> JSON을 POST로 보내요. 5초 안에 2xx로 답하지 않으면
          1초, 5초, 30초 뒤 최대 세 번 다시 보내요.
        </p>
        <p>
          앱 상세의 웹훅 전송 기록에서 최근 7일 전송 결과를 보고 다시 보낼 수 있어요. 다시 보낸 이벤트는
          <span translate='no'>X-Gtcast-Event-Id</span>가 같아요.
        </p>
        <p>
          시크릿을 잃어버렸거나 바꿔야 하면 앱 상세에서 재발급해요. 재발급하면 이전 시크릿은 바로 못 써요.
        </p>
        <DocTable
          head={['헤더', '값']}
          widths={['32%', '68%']}
          rows={[
            ['X-Gtcast-Event-Id', 'cast-event의 id. 같은 id가 두 번 오면 한 번만 처리하세요'],
            ['X-Gtcast-Timestamp', '보낸 시각, 유닉스 초'],
            ['X-Gtcast-Signature', 'sha256= 뒤에 HMAC-SHA256(시크릿, 타임스탬프 + "." + 본문) 16진수'],
          ]}
        />
        <h3>서명 확인 예시 (Node, Express)</h3>
        <HighlightedCode code={SIGNATURE_EXAMPLE} />
      </section>

      <section id='rest' className='docs-section' aria-labelledby='d-rest'>
        <h2 id='d-rest'>REST로 조회하기</h2>
        <p>
          <span translate='no'>x-api-key</span> 헤더에 API 키를 넣어요. 이벤트는 30일 동안 보관해요. 허용받지 않은 스트리머나 종류를 물으면
          403이에요.
        </p>
        <DocTable
          head={['요청', '설명']}
          widths={['32%', '68%']}
          rows={[
            ['GET /streamers', '이 앱을 허용한 스트리머 목록. 스트리머 하나에 한 항목'],
            ['GET /events', '지난 이벤트, 오래된 것부터. 응답은 { items, nextAfter }'],
          ]}
        />
        <p>
          스트리머 하나에 여러 플랫폼이 붙을 수 있고, <span translate='no'>cast-event</span>의 <span translate='no'>platform</span>으로
          구분해요.
        </p>
        <DocTable
          head={['/streamers 필드', '설명']}
          widths={['32%', '68%']}
          rows={[
            ['id', '스트리머 id. cast-event의 streamerId와 같아요'],
            ['displayName', '스트리머 표시 이름'],
            ['accounts', '연결한 플랫폼 계정 목록. platform, channelId, channelName'],
            ['events', '허용한 이벤트 종류'],
            ['grantedAt', '허용한 시각'],
          ]}
        />
        <HighlightedCode code={STREAMERS_EXAMPLE} />
        <DocTable
          head={['/events 쿼리', '설명']}
          widths={['32%', '68%']}
          rows={[
            ['streamerId', '필수'],
            ['type', 'chat, donation, subscription 중 하나. 없으면 허용된 종류 전부'],
            ['after', '이 id 다음부터. 앞 응답의 nextAfter를 넣어요'],
            ['limit', '기본 50, 최대 100'],
          ]}
        />
        <HighlightedCode code={CURL_EXAMPLE} />
      </section>
    </main>
  );
}
