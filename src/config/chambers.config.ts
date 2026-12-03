export interface ChamberDefinition {
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  symbolDescription: string;
  accentHex: string;
  stepNumber: number;
  implemented: boolean;
  /** Normalized angle around the 3D Celestial Archive Map ring */
  mapAngleRad: number;
}

export const CHAMBERS: readonly ChamberDefinition[] = [
  {
    slug: 'hall-of-identity',
    number: '01',
    name: 'Hall of Identity',
    subtitle: 'Personal story, about me & background',
    symbolDescription: 'Antique compass and manuscript',
    accentHex: '#b89a68',
    stepNumber: 2,
    implemented: true,
    mapAngleRad: 0,
  },
  {
    slug: 'celestial-observatory',
    number: '02',
    name: 'Celestial Observatory',
    subtitle: 'Education, career timeline & future goals',
    symbolDescription: 'Constellation and timeline',
    accentHex: '#8ba9c6',
    stepNumber: 3,
    implemented: true,
    mapAngleRad: (Math.PI * 2 * 1) / 9,
  },
  {
    slug: 'knowledge-sanctum',
    number: '03',
    name: 'Knowledge Sanctum',
    subtitle: 'Skills and technical knowledge',
    symbolDescription: 'Interactive knowledge tree',
    accentHex: '#9d84b7',
    stepNumber: 4,
    implemented: true,
    mapAngleRad: (Math.PI * 2 * 2) / 9,
  },
  {
    slug: 'creation-chamber',
    number: '04',
    name: 'Creation Chamber',
    subtitle: 'Projects and technical case studies',
    symbolDescription: 'Floating project artefacts',
    accentHex: '#5ca4a9',
    stepNumber: 5,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 3) / 9,
  },
  {
    slug: 'hall-of-recognition',
    number: '05',
    name: 'Hall of Recognition',
    subtitle: 'Achievements and certifications',
    symbolDescription: 'Trophy gallery',
    accentHex: '#c2a36a',
    stepNumber: 6,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 4) / 9,
  },
  {
    slug: 'experimental-laboratory',
    number: '06',
    name: 'Experimental Laboratory',
    subtitle: 'Learning, research and experiments',
    symbolDescription: 'Computational research model',
    accentHex: '#4fa8a0',
    stepNumber: 7,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 5) / 9,
  },
  {
    slug: 'council-chamber',
    number: '07',
    name: 'Council Chamber',
    subtitle: 'Teamwork and leadership',
    symbolDescription: 'Monumental roundtable',
    accentHex: '#b87a8c',
    stepNumber: 8,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 6) / 9,
  },
  {
    slug: 'recruiters-dossier',
    number: '08',
    name: "Recruiter's Dossier",
    subtitle: 'Professional information and resume',
    symbolDescription: 'Illuminated professional archive',
    accentHex: '#a3b1bf',
    stepNumber: 9,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 7) / 9,
  },
  {
    slug: 'final-portal',
    number: '09',
    name: 'The Final Portal',
    subtitle: 'Contact and social connections',
    symbolDescription: 'Celestial window and portal',
    accentHex: '#93a8c8',
    stepNumber: 10,
    implemented: false,
    mapAngleRad: (Math.PI * 2 * 8) / 9,
  },
] as const;

export function getChamberBySlug(slug: string): ChamberDefinition | undefined {
  return CHAMBERS.find((c) => c.slug === slug);
}
