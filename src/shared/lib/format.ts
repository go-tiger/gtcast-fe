const DATE_PARTS = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function seoulDate(value: string): [string, string, string] {
  const [year, month, day] = DATE_PARTS.format(new Date(value)).split('-');
  return [year, month, day];
}

export function formatDate(value: string): string {
  return seoulDate(value).join('.');
}

export function formatDateLong(value: string): string {
  const [year, month, day] = seoulDate(value);
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}
