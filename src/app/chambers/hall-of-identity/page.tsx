import type { Metadata } from 'next';
import { HallOfIdentityView } from '@/features/chambers/hall-of-identity/components/HallOfIdentityView';

export const metadata: Metadata = {
  title: 'Hall of Identity | Vanshaj Dudhe — The Grand Archive',
  description:
    'Personal story, academic identity, portrait archive, and professional direction of Vanshaj Dudhe.',
};

export default function HallOfIdentityPage() {
  return <HallOfIdentityView />;
}
