import type { Metadata } from 'next';
import { KnowledgeSanctumView } from '@/features/chambers/knowledge-sanctum/components/KnowledgeSanctumView';

export const metadata: Metadata = {
  title: 'Knowledge Sanctum (Skills & Technical Knowledge) | Vanshaj Dudhe — The Grand Archive',
  description:
    'Interactive 3D Living Knowledge Tree showcasing Vanshaj Dudhe’s programming languages, web foundations, Python data-analysis ecosystem, databases, tools, and practical applications.',
};

export default function KnowledgeSanctumPage() {
  return <KnowledgeSanctumView />;
}
