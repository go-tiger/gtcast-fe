const WIDTHS = ['30%', '20%', '12%'];

export default function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div aria-busy='true' aria-label='불러오는 중' role='status'>
      <div className='skeleton-head' />
      {Array.from({ length: rows }, (_, row) => (
        <div className='skeleton-row' key={row}>
          {WIDTHS.map(width => (
            <span className='skeleton-bar' key={width} style={{ width }} />
          ))}
        </div>
      ))}
    </div>
  );
}
