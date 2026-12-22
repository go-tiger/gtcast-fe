import type { Metadata } from 'next';
import MyConnections from '@/features/streamer/components/MyConnections';

export const metadata: Metadata = {
  title: '연결 관리',
};

export default function MePage() {
  return <MyConnections />;
}
