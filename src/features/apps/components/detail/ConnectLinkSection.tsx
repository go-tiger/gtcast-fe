import { connectUrl } from '@/features/apps/lib/apps';
import Button from '@/shared/components/Button';
import CopyButton from '@/shared/components/CopyButton';

export default function ConnectLinkSection({ connectPath }: { connectPath: string }) {
  const url = connectUrl(connectPath);

  return (
    <section className='detail-section' aria-labelledby='section-link'>
      <h2 id='section-link'>스트리머 연결 링크</h2>
      <p className='detail-text'>
        스트리머가 이 링크를 열고 치지직으로 로그인해 허용하면, 그 방송의 이벤트를 받을 수 있어요.
      </p>
      <div className='detail-row'>
        <code className='link-box'>{url}</code>
        <CopyButton value={url} />
        <Button variant='quiet' href={url} target='_blank' rel='noopener noreferrer'>
          허용 화면 보기
        </Button>
      </div>
    </section>
  );
}
