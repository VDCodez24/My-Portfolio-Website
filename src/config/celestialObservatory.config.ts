export type MilestoneCategory = 'academic' | 'professional' | 'future';
export type MilestoneStatus = 'completed' | 'ongoing' | 'future';

export interface ChronoMilestone {
  id: string;
  sequence: number;
  numberLabel: string;
  category: MilestoneCategory;
  status: MilestoneStatus;
  statusLabel: 'COMPLETED' | 'ONGOING' | 'FUTURE';
  stageLabel: string;
  shortTitle: string;
  quickLabel: string;
  primaryMetric: string;
  description: string;
  details: string[];
  /** Optional internal cross-link for supplementary chambers */
  crossLink?: {
    label: string;
    href: string;
  };
  /** Deterministic 3D coordinates computed from chronological sequence */
  position3D: [number, number, number];
}

export const OBSERVATORY_PALETTE = {
  midnightNavy: '#080D1B',
  secondaryBlue: '#101A35',
  deepIndigo: '#252C60',
  icyCyan: '#72D6F2',
  stellarBlue: '#8CAEF6',
  celestialViolet: '#9586E9',
  starWhite: '#F2F6FF',
  brushedSilver: '#AAB8CA',
  antiqueBrass: '#9D8966',
} as const;

export function getCategoryAccentHex(category: MilestoneCategory): string {
  switch (category) {
    case 'academic':
      return OBSERVATORY_PALETTE.icyCyan;
    case 'professional':
      return OBSERVATORY_PALETTE.celestialViolet;
    case 'future':
      return OBSERVATORY_PALETTE.starWhite;
  }
}

/**
 * Deterministic winding star-path coordinate generator.
 * Ensures 3D star positions always match chronological sequence without hardcoding.
 */
function computeConstellationPosition(
  index: number,
  total: number
): [number, number, number] {
  const progress = total > 1 ? index / (total - 1) : 0;
  const x = Math.sin(progress * Math.PI * 2.2) * 3.4;
  const y = -2.2 + progress * 5.6;
  const z = -2.5 - Math.cos(progress * Math.PI * 1.8) * 2.2;
  return [Number(x.toFixed(2)), Number(y.toFixed(2)), Number(z.toFixed(2))];
}

type MilestoneSeed = Omit<ChronoMilestone, 'sequence' | 'numberLabel' | 'position3D'>;

const MILESTONE_SEEDS: MilestoneSeed[] = [
  {
    id: 'milestone-10th',
    category: 'academic',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: 'Earlier Education',
    shortTitle: 'Secondary Education (10th)',
    quickLabel: '10th — 96.80%',
    primaryMetric: '96.80%',
    description: 'Completed 10th standard secondary education with distinction.',
    details: [
      'Stage: Secondary Education',
      'Academic Result: 96.80%',
      'Built strong analytical, mathematical, and problem-solving fundamentals.',
    ],
  },
  {
    id: 'milestone-12th',
    category: 'academic',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: 'Higher Secondary',
    shortTitle: 'Higher Secondary Education (12th)',
    quickLabel: '12th — 90.80%',
    primaryMetric: '90.80%',
    description: 'Completed 12th standard higher secondary studies prior to engineering.',
    details: [
      'Stage: Higher Secondary Education',
      'Academic Result: 90.80%',
      'Prepared for undergraduate Computer Science and Engineering.',
    ],
  },
  {
    id: 'milestone-ug-begin',
    category: 'academic',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: 'Undergraduate Beginning',
    shortTitle: 'B.Tech CSE — GCOEN (RTMNU)',
    quickLabel: 'B.Tech CSE — GCOEN',
    primaryMetric: 'GCOEN · 2029',
    description:
      'Started B.Tech in Computer Science and Engineering at Government College of Engineering, Nagpur.',
    details: [
      'Institution: Government College of Engineering, Nagpur (GCOEN)',
      'Degree: B.Tech — Computer Science and Engineering',
      'University: Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)',
      'Expected Graduation: 2029',
    ],
  },
  {
    id: 'milestone-sem-1',
    category: 'academic',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: 'Semester 1',
    shortTitle: 'First Semester Progression',
    quickLabel: 'Semester 1 — 8.73 SGPA',
    primaryMetric: '8.73 SGPA',
    description: 'Recorded 8.73 SGPA in the opening undergraduate semester.',
    details: [
      'Stage: Semester 1 (First Year)',
      'Result: 8.73 SGPA (individual semester result)',
      'Core programming and engineering foundations.',
    ],
  },
  {
    id: 'milestone-sem-2',
    category: 'academic',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: 'Semester 2',
    shortTitle: 'Second Semester Progression',
    quickLabel: 'Semester 2 — 8.57 SGPA',
    primaryMetric: '8.57 SGPA',
    description: 'Recorded 8.57 SGPA in the second undergraduate semester.',
    details: [
      'Stage: Semester 2 (First Year)',
      'Result: 8.57 SGPA (individual semester result)',
      'Continued computer science and quantitative coursework.',
    ],
  },
  {
    id: 'milestone-sem-3',
    category: 'academic',
    status: 'ongoing',
    statusLabel: 'ONGOING',
    stageLabel: 'Current Academic Stage',
    shortTitle: 'Second Year — Semester 3',
    quickLabel: 'Current — Semester 3',
    primaryMetric: 'Year 2 · Sem 3',
    description:
      'Currently pursuing Second Year, Semester 3 in B.Tech Computer Science and Engineering.',
    details: [
      'Current Stage: Second Year — Semester 3',
      'Institution: Government College of Engineering, Nagpur (RTMNU)',
      'SGPA is not yet published for this ongoing semester.',
    ],
  },
  {
    id: 'milestone-comsa',
    category: 'professional',
    status: 'ongoing',
    statusLabel: 'ONGOING',
    stageLabel: 'October 2026 – June 2027',
    shortTitle: 'GCOEN COMSA — Technical Co-Head',
    quickLabel: 'GCOEN COMSA',
    primaryMetric: 'Technical Co-Head',
    description:
      'Serving as Technical Co-Head for the Computer Science Students Association at GCOEN.',
    details: [
      'Role: Technical Co-Head',
      'Organisation: GCOEN COMSA',
      'Recorded Period: October 2026 – June 2027',
      'Category: Professional & Collaborative Development',
    ],
  },
  {
    id: 'milestone-hackronyx',
    category: 'professional',
    status: 'completed',
    statusLabel: 'COMPLETED',
    stageLabel: '24-Hour Hackathon',
    shortTitle: 'HACKRONYX 2.0 — Runner-Up',
    quickLabel: 'HACKRONYX 2.0 (2nd)',
    primaryMetric: '2nd Place',
    description:
      'Runner-up (2nd Place) with Team Epoch Zero at SVPCET for RaktSetu / Life Share.',
    details: [
      'Event: HACKRONYX 2.0 (24-Hour Hackathon, SVPCET)',
      'Team: Team Epoch Zero',
      'Prototype: RaktSetu / Life Share (blood-donation mobilisation)',
    ],
    crossLink: {
      label: 'View in Hall of Recognition',
      href: '/chambers/hall-of-recognition',
    },
  },
  {
    id: 'milestone-next-horizon',
    category: 'future',
    status: 'future',
    statusLabel: 'FUTURE',
    stageLabel: 'Next Horizon',
    shortTitle: 'Aspiring AI/ML Engineer',
    quickLabel: 'Future — AI/ML Engineer',
    primaryMetric: 'FUTURE DIRECTION',
    description:
      'Building towards a career in intelligent systems through CS, ML, and practical engineering.',
    details: [
      'Future Direction: Aspiring AI/ML Engineer',
      'Focus Areas: Artificial Intelligence, Machine Learning, Software Engineering, Intelligent Systems, Practical Technology Development',
      'Explicitly marks future trajectory rather than a completed role.',
    ],
    crossLink: {
      label: 'Explore Knowledge Sanctum',
      href: '/chambers/knowledge-sanctum',
    },
  },
];

export const OBSERVATORY_MILESTONES: readonly ChronoMilestone[] = MILESTONE_SEEDS.map(
  (seed, idx) => ({
    ...seed,
    sequence: idx + 1,
    numberLabel: String(idx + 1).padStart(2, '0'),
    position3D: computeConstellationPosition(idx, MILESTONE_SEEDS.length),
  })
);

export const CELESTIAL_OBSERVATORY_CONFIG = {
  chamber: {
    number: '02',
    name: 'CELESTIAL OBSERVATORY',
    friendlyLabel: 'Education, Career Timeline & Future Goals',
    fullTitle: 'CELESTIAL OBSERVATORY (Education, Career Timeline & Future Goals)',
    statement: 'Every milestone shapes the next horizon.',
    introDescription:
      'Explore my academic progression, experiences and direction towards AI/ML engineering.',
  },
  academicConstellation: {
    heading: 'THE ACADEMIC CONSTELLATION',
    subheading: 'Verified Academic Progression & Results',
    clusters: [
      {
        id: 'school',
        label: 'School Education',
        title: '10th Standard',
        metric: '96.80%',
        meta: 'Earlier Education · Secondary',
      },
      {
        id: 'higher-secondary',
        label: 'Higher Secondary',
        title: '12th Standard',
        metric: '90.80%',
        meta: 'Higher Secondary Education',
      },
      {
        id: 'undergraduate',
        label: 'Undergraduate Education',
        title: 'GCOEN — B.Tech CSE',
        metric: '2029',
        meta: 'RTMNU · Expected Graduation',
      },
      {
        id: 'semesters',
        label: 'Semester Progression',
        title: 'Current Stage: Year 2 · Sem 3',
        metric: '8.73 / 8.57',
        meta: 'Sem 1 & Sem 2 SGPAs (Ongoing Sem 3)',
      },
    ],
    sgpaComparison: [
      { label: 'Semester 1', sgpa: 8.73, note: 'Completed' },
      { label: 'Semester 2', sgpa: 8.57, note: 'Completed' },
    ],
  },
  professionalJourney: {
    heading: 'PROFESSIONAL JOURNEY',
    subheading: 'Collaborative Leadership & Hackathon Exposure',
    items: [
      {
        id: 'pro-comsa',
        role: 'Technical Co-Head',
        organisation: 'GCOEN COMSA',
        period: 'October 2026 – June 2027',
        status: 'ONGOING' as const,
        description:
          'Collaborative technical leadership within the Computer Science Students Association at GCOEN.',
      },
      {
        id: 'pro-hackronyx',
        role: 'Runner-Up (2nd Place)',
        organisation: 'HACKRONYX 2.0 · SVPCET',
        period: '24-Hour Hackathon · Team Epoch Zero',
        status: 'COMPLETED' as const,
        description:
          'Collaborated on RaktSetu / Life Share, an intelligent blood-donation mobilisation prototype.',
        links: [
          { label: 'Hall of Recognition', href: '/chambers/hall-of-recognition' },
          { label: 'Creation Chamber', href: '/chambers/creation-chamber' },
        ],
      },
    ],
  },
  nextHorizon: {
    badge: 'FUTURE DIRECTION',
    heading: 'THE NEXT HORIZON',
    supportingTitle: 'Aspiring AI/ML Engineer',
    description:
      'Building towards a career in intelligent systems through computer science, machine learning and practical engineering.',
    focusAreas: [
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
      'Intelligent Systems',
      'Practical Technology Development',
    ],
  },
} as const;
