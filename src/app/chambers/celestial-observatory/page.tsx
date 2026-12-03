import type { Metadata } from 'next';
import { CelestialObservatoryView } from '@/features/chambers/celestial-observatory/components/CelestialObservatoryView';

export const metadata: Metadata = {
  title: 'Celestial Observatory (Academic & Career Journey) | Vanshaj Dudhe — The Grand Archive',
  description:
    'Interactive 3D chronological constellation timeline of Vanshaj Dudhe’s academic progression, engineering milestones, and future direction towards AI/ML engineering.',
};

export default function CelestialObservatoryPage() {
  return <CelestialObservatoryView />;
}
