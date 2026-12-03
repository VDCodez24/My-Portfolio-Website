export type SkillCategoryId =
  | 'programming'
  | 'web-foundations'
  | 'data-analysis'
  | 'databases'
  | 'development-tools'
  | 'presentations';

export interface KnowledgeBranch {
  id: SkillCategoryId;
  number: string;
  name: string;
  shortName: string;
  subtitle?: string;
  accentHex: string;
  /** 3D curve anchor for the branch tip */
  tipPosition3D: [number, number, number];
  /** Midpoint control for smooth curved 3D branch */
  midPosition3D: [number, number, number];
  trunkAttachY: number;
}

export interface KnowledgeSkill {
  id: string;
  name: string;
  shortName: string;
  branchId: SkillCategoryId;
  iconKey: string;
  applicationStatus: 'Applied Skill' | 'Development Tool' | 'Listed Skill — Use Case Pending';
  shortDescription: string;
  whereUsed: string;
  practicalHighlight?: string;
  relatedLink?: {
    label: string;
    href: string;
    external?: boolean;
  };
  displayOrder: number;
  /** Computed 3D attachment coordinates along the parent branch */
  leafPosition3D: [number, number, number];
}

export const SANCTUM_PALETTE = {
  primaryBg: '#081310',
  secondaryBg: '#0D1C18',
  forestGraphite: '#17251F',
  deepEmerald: '#155E46',
  luminousEmerald: '#39D6A0',
  icyCyan: '#70DCCF',
  mutedSilver: '#B4C8C1',
  warmIvory: '#F2EFE8',
  antiqueBrass: '#A99168',
} as const;

export const KNOWLEDGE_BRANCHES: readonly KnowledgeBranch[] = [
  {
    id: 'programming',
    number: '01',
    name: 'PROGRAMMING LANGUAGES',
    shortName: 'Programming',
    accentHex: '#39D6A0',
    trunkAttachY: 1.5,
    midPosition3D: [-2.1, 2.55, 0.7],
    tipPosition3D: [-3.9, 3.35, 1.2],
  },
  {
    id: 'web-foundations',
    number: '02',
    name: 'WEB DEVELOPMENT FOUNDATIONS',
    shortName: 'Web Foundations',
    accentHex: '#70DCCF',
    trunkAttachY: 1.9,
    midPosition3D: [2.0, 2.8, 0.8],
    tipPosition3D: [3.6, 3.45, 1.25],
  },
  {
    id: 'data-analysis',
    number: '03',
    name: 'DATA ANALYSIS & VISUALIZATION',
    shortName: 'Data Analysis',
    subtitle: 'PYTHON DATA ANALYSIS ECOSYSTEM',
    accentHex: '#5CE3B5',
    trunkAttachY: 2.55,
    midPosition3D: [-1.85, 3.8, -0.55],
    tipPosition3D: [-3.45, 4.75, -0.95],
  },
  {
    id: 'databases',
    number: '04',
    name: 'DATABASE SYSTEMS',
    shortName: 'Databases',
    accentHex: '#70DCCF',
    trunkAttachY: 2.75,
    midPosition3D: [1.9, 3.95, -0.6],
    tipPosition3D: [3.4, 4.7, -1.05],
  },
  {
    id: 'development-tools',
    number: '05',
    name: 'DEVELOPMENT & VERSION CONTROL TOOLS',
    shortName: 'Development Tools',
    accentHex: '#8CC9B8',
    trunkAttachY: 3.15,
    midPosition3D: [-0.95, 4.55, 1.1],
    tipPosition3D: [-1.85, 5.4, 1.75],
  },
  {
    id: 'presentations',
    number: '06',
    name: 'PRESENTATION & COMMUNICATION TOOLS',
    shortName: 'Presentations',
    accentHex: '#A99168',
    trunkAttachY: 3.3,
    midPosition3D: [1.1, 4.65, 1.0],
    tipPosition3D: [2.15, 5.35, 1.65],
  },
] as const;

type SkillSeed = Omit<KnowledgeSkill, 'leafPosition3D'>;

const SKILL_SEEDS: SkillSeed[] = [
  // Branch 01: Programming Languages
  {
    id: 'skill-c',
    name: 'C Programming',
    shortName: 'C',
    branchId: 'programming',
    iconKey: 'c',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Foundational procedural programming and memory-level problem solving.',
    whereUsed: 'Data Structures and Algorithms learning, problem-solving, and programming practice.',
    displayOrder: 1,
  },
  {
    id: 'skill-cpp',
    name: 'C++ Programming',
    shortName: 'C++',
    branchId: 'programming',
    iconKey: 'cpp',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Algorithmic problem solving and competitive coding foundations.',
    whereUsed: 'DSA learning, LeetCode problem solving, and participation in offline coding competitions.',
    practicalHighlight: 'CODEVENTURE — GCOEN (Adhyaay · February 2026): Participated and qualified for Round 2.',
    relatedLink: {
      label: 'View Journey in Celestial Observatory',
      href: '/chambers/celestial-observatory',
    },
    displayOrder: 2,
  },
  {
    id: 'skill-python',
    name: 'Python Programming',
    shortName: 'Python',
    branchId: 'programming',
    iconKey: 'python',
    applicationStatus: 'Applied Skill',
    shortDescription: 'General-purpose programming and Python data-analysis workflows.',
    whereUsed: 'Used in a basic data-analysis project alongside Python’s data-analysis ecosystem.',
    displayOrder: 3,
  },

  // Branch 02: Web Development Foundations
  {
    id: 'skill-html',
    name: 'HTML',
    shortName: 'HTML',
    branchId: 'web-foundations',
    iconKey: 'html',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Semantic markup for building and structuring web pages.',
    whereUsed: 'College projects and first-year web-development fundamentals.',
    displayOrder: 4,
  },
  {
    id: 'skill-css',
    name: 'CSS',
    shortName: 'CSS',
    branchId: 'web-foundations',
    iconKey: 'css',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Styling and organising web-page layouts.',
    whereUsed: 'College projects and first-year basic web-design practice.',
    displayOrder: 5,
  },

  // Branch 03: Data Analysis & Visualization
  {
    id: 'skill-numpy',
    name: 'NumPy',
    shortName: 'NumPy',
    branchId: 'data-analysis',
    iconKey: 'numpy',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Numerical array foundations in Python.',
    whereUsed: 'Used as part of a basic Python data-analysis project.',
    practicalHighlight: 'Part of the Python Data Analysis Ecosystem.',
    displayOrder: 6,
  },
  {
    id: 'skill-pandas',
    name: 'Pandas',
    shortName: 'Pandas',
    branchId: 'data-analysis',
    iconKey: 'pandas',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Tabular data handling and structured inspection in Python.',
    whereUsed: 'Used as part of a basic Python data-analysis project.',
    practicalHighlight: 'Part of the Python Data Analysis Ecosystem.',
    displayOrder: 7,
  },
  {
    id: 'skill-matplotlib',
    name: 'Matplotlib',
    shortName: 'Matplotlib',
    branchId: 'data-analysis',
    iconKey: 'matplotlib',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Core Python plotting and visual data representation.',
    whereUsed: 'Used as part of a basic Python data-analysis project.',
    practicalHighlight: 'Part of the Python Data Analysis Ecosystem.',
    displayOrder: 8,
  },
  {
    id: 'skill-seaborn',
    name: 'Seaborn',
    shortName: 'Seaborn',
    branchId: 'data-analysis',
    iconKey: 'seaborn',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Statistical data visualization built on Python.',
    whereUsed: 'Used as part of a basic Python data-analysis project.',
    practicalHighlight: 'Part of the Python Data Analysis Ecosystem.',
    displayOrder: 9,
  },

  // Branch 04: Database Systems
  {
    id: 'skill-mysql',
    name: 'MySQL',
    shortName: 'MySQL',
    branchId: 'databases',
    iconKey: 'mysql',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Relational SQL database management.',
    whereUsed: 'Used in hackathon projects for database-related work.',
    relatedLink: {
      label: 'Explore Creation Chamber',
      href: '/chambers/creation-chamber',
    },
    displayOrder: 10,
  },
  {
    id: 'skill-postgres',
    name: 'PostgreSQL',
    shortName: 'PostgreSQL',
    branchId: 'databases',
    iconKey: 'postgres',
    applicationStatus: 'Listed Skill — Use Case Pending',
    shortDescription: 'Relational database system included in my technical skills profile.',
    whereUsed: 'Included in my technical skills profile; specific personal project-use details are yet to be confirmed.',
    displayOrder: 11,
  },

  // Branch 05: Development & Version Control Tools
  {
    id: 'skill-git',
    name: 'Git',
    shortName: 'Git',
    branchId: 'development-tools',
    iconKey: 'git',
    applicationStatus: 'Development Tool',
    shortDescription: 'Distributed version control technology.',
    whereUsed: 'Version control workflow in software development and collaborative builds.',
    displayOrder: 12,
  },
  {
    id: 'skill-github',
    name: 'GitHub',
    shortName: 'GitHub',
    branchId: 'development-tools',
    iconKey: 'github',
    applicationStatus: 'Development Tool',
    shortDescription: 'Code repository hosting and collaboration platform.',
    whereUsed: 'Hosting code repositories and collaborative project work.',
    relatedLink: {
      label: 'Open GitHub Profile',
      href: 'https://github.com/VDCodez24',
      external: true,
    },
    displayOrder: 13,
  },
  {
    id: 'skill-vscode',
    name: 'Visual Studio Code',
    shortName: 'VS Code',
    branchId: 'development-tools',
    iconKey: 'vscode',
    applicationStatus: 'Development Tool',
    shortDescription: 'Primary code editor and development environment.',
    whereUsed: 'Everyday programming workflow across C, C++, Python, and web development.',
    displayOrder: 14,
  },

  // Branch 06: Presentation & Communication Tools
  {
    id: 'skill-powerpoint',
    name: 'Microsoft PowerPoint',
    shortName: 'PowerPoint',
    branchId: 'presentations',
    iconKey: 'powerpoint',
    applicationStatus: 'Applied Skill',
    shortDescription: 'Presentation design and product-pitch communication.',
    whereUsed: 'Used to create presentations and pitch products developed during project and hackathon activities.',
    displayOrder: 15,
  },
];

function computeLeafPosition(seed: SkillSeed, indexInBranch: number, countInBranch: number): [number, number, number] {
  const branch = KNOWLEDGE_BRANCHES.find((b) => b.id === seed.branchId)!;
  const t = countInBranch === 1 ? 0.92 : 0.52 + (indexInBranch / (countInBranch - 1)) * 0.48;
  const spreadAngle = (indexInBranch - (countInBranch - 1) / 2) * 0.55;

  const baseX = branch.midPosition3D[0] * (1 - t) + branch.tipPosition3D[0] * t;
  const baseY = branch.midPosition3D[1] * (1 - t) + branch.tipPosition3D[1] * t;
  const baseZ = branch.midPosition3D[2] * (1 - t) + branch.tipPosition3D[2] * t;

  return [
    Number((baseX + Math.sin(spreadAngle) * 0.42).toFixed(2)),
    Number((baseY + 0.18 + (indexInBranch % 2) * 0.24).toFixed(2)),
    Number((baseZ + Math.cos(spreadAngle) * 0.34).toFixed(2)),
  ];
}

export const KNOWLEDGE_SKILLS: readonly KnowledgeSkill[] = SKILL_SEEDS.map((seed) => {
  const siblings = SKILL_SEEDS.filter((s) => s.branchId === seed.branchId);
  const idx = siblings.findIndex((s) => s.id === seed.id);
  return {
    ...seed,
    leafPosition3D: computeLeafPosition(seed, idx, siblings.length),
  };
});

export const GROWING_KNOWLEDGE_AREAS = [
  {
    id: 'grow-ai',
    title: 'Artificial Intelligence',
    status: 'FOCUS AREA / DEVELOPING',
    note: 'Core long-term engineering direction.',
  },
  {
    id: 'grow-ml',
    title: 'Machine Learning',
    status: 'FOCUS AREA / DEVELOPING',
    note: 'Building statistical, Python, and modelling foundations.',
  },
  {
    id: 'grow-is',
    title: 'Intelligent Systems',
    status: 'FOCUS AREA / DEVELOPING',
    note: 'Applying software engineering and ML towards practical systems.',
  },
] as const;

export const KNOWLEDGE_SANCTUM_CONFIG = {
  chamber: {
    number: '03',
    name: 'KNOWLEDGE SANCTUM',
    friendlyLabel: 'Skills & Technical Knowledge',
    fullTitle: 'KNOWLEDGE SANCTUM (Skills & Technical Knowledge)',
    subtitle: 'The Living Knowledge Tree — Practical Skills & Applications',
  },
} as const;
