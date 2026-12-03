import type { Metadata } from 'next';
import { InteriorHomepage } from '@/features/interior';

export const metadata: Metadata = {
  title: 'The Grand Atrium | Vanshaj Dudhe',
  description:
    'Internal portfolio homepage of Vanshaj Dudhe — CSE Undergraduate & Aspiring AI/ML Engineer.',
};

export default function AtriumPage() {
  return <InteriorHomepage />;
}
