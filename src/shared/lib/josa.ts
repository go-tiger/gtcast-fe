const HANGUL_START = 0xac00;
const HANGUL_END = 0xd7a3;
const RIEUL = 8;

const DIGIT_FINALS: Record<string, number> = { 0: 21, 1: RIEUL, 3: 16, 6: 1, 7: RIEUL, 8: RIEUL };

function finalConsonant(word: string): number {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0);
  if (code >= HANGUL_START && code <= HANGUL_END) return (code - HANGUL_START) % 28;
  return DIGIT_FINALS[last] ?? 0;
}

export function subject(word: string): string {
  return `${word}${finalConsonant(word) ? '이' : '가'}`;
}

export function topic(word: string): string {
  return `${word}${finalConsonant(word) ? '은' : '는'}`;
}

export function direction(word: string): string {
  const final = finalConsonant(word);
  return `${word}${final && final !== RIEUL ? '으로' : '로'}`;
}
