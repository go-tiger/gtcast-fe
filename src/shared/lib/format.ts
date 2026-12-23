const DATE_PARTS = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function seoulDate(value: string): [string, string, string] {
  const parts = DATE_PARTS.formatToParts(new Date(value));
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? '';
  return [pick('year'), pick('month'), pick('day')];
}

export function formatDate(value: string): string {
  return seoulDate(value).join('.');
}

export function formatDateLong(value: string): string {
  const [year, month, day] = seoulDate(value);
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}

const TIME = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export function formatTime(value: string): string {
  const parts = TIME.formatToParts(new Date(value));
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? '';
  return [pick('hour'), pick('minute'), pick('second')].join(':');
}
