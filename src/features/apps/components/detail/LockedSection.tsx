export default function LockedSection({ title }: { title: string }) {
  return (
    <section className='detail-section'>
      <h2>{title}</h2>
      <p className='detail-text off'>승인된 앱에서만 쓸 수 있어요.</p>
    </section>
  );
}
