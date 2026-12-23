import Link from 'next/link';
import { API_URL } from '@/shared/lib/site';

export default function SocketQuickstart() {
  return (
    <section className='quickstart' aria-labelledby='quickstart'>
      <div className='quickstart-intro'>
        <h2 id='quickstart'>소켓으로 받기</h2>
        <p>API 키로 붙고, 허용받은 스트리머를 구독하면 이벤트가 바로 와요.</p>
        <div className='quickstart-links'>
          <Link href='/docs#webhook'>웹훅으로 받기</Link>
          <Link href='/docs#rest'>지난 이벤트 조회(REST)</Link>
          <Link href='/docs#cast-event'>cast-event 형식</Link>
        </div>
      </div>
      <pre className='code' translate='no'>
        <code>
          <span className='kw'>import</span> {'{ io }'} <span className='kw'>from</span>{' '}
          <span className='str'>&quot;socket.io-client&quot;</span>;{'\n\n'}
          <span className='kw'>const</span> socket = io(<span className='str'>&quot;{API_URL}&quot;</span>,{' '}
          {'{ auth: { apiKey } }'});{'\n\n'}
          socket.emit(<span className='str'>&quot;subscribe&quot;</span>, {'{ streamerId, events: ['}
          <span className='str'>&quot;chat&quot;</span>, <span className='str'>&quot;donation&quot;</span>
          {'] }'}, console.log);{'\n'}
          socket.on(<span className='str'>&quot;chat&quot;</span>, (e) =&gt; console.log(e.nickname, e.message));{'\n'}
          socket.on(<span className='str'>&quot;donation&quot;</span>, (e) =&gt; console.log(e.nickname, e.amount));
        </code>
      </pre>
    </section>
  );
}
