import { EVENT_LABELS, type EventType } from '@/shared/lib/events';

function sample(type: EventType, at: string, fields: object): string {
  return JSON.stringify({ id: '1024', platform: 'chzzk', streamerId: '7', type, at, ...fields }, null, 2);
}

export const EVENT_SAMPLES: Record<EventType, string> = {
  chat: sample('chat', '2026-12-22T11:42:08.512Z', {
    nickname: '도토리',
    message: '오늘 방송 몇 시까지 해요?',
    userRole: 'common_user',
  }),
  donation: sample('donation', '2026-12-22T11:43:51.090Z', {
    nickname: '별빛',
    amount: 5000,
    message: '커피 한 잔 드세요',
    donationType: 'CHAT',
  }),
  subscription: sample('subscription', '2026-12-22T11:45:17.734Z', {
    nickname: '밤산책',
    tierNo: 1,
    tierName: '기본',
    month: 3,
  }),
};

export const EVENT_TABS = (Object.keys(EVENT_LABELS) as EventType[]).map(type => ({
  id: type,
  label: EVENT_LABELS[type],
  code: EVENT_SAMPLES[type],
}));
