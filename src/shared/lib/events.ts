export type EventType = 'chat' | 'donation' | 'subscription';
export type Platform = 'chzzk' | 'soop' | 'cime';

export const EVENT_LABELS: Record<EventType, string> = {
  chat: '채팅',
  donation: '후원',
  subscription: '구독',
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  chzzk: '치지직',
  soop: '숲',
  cime: '씨미',
};

export function formatEvents(events: EventType[]): string {
  return events.map(event => EVENT_LABELS[event]).join(', ');
}
