export type ProjectStatus = 'Deployed' | 'Prototype / Hackathon' | 'Concept';

export interface PortfolioProject {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  status: ProjectStatus;
  team?: string;
  outcome?: string;
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
  boundaryNote?: string;
}

export interface ExplorationGroup {
  id: string;
  number: string;
  title: string;
  status: 'EXPLORING' | 'LEARNING' | 'BUILDING' | 'PLANNED';
  summary: string;
  topics: string[];
}

export interface MilestoneItem {
  id: string;
  category: 'Achievement' | 'Certification';
  period: string;
  title: string;
  issuerOrEvent: string;
  description: string;
  verificationUrl?: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    publicName: 'Vanshaj Dudhe',
    fullName: 'Vanshaj VijayKumar Dudhe',
    monogram: 'VD',
    headline: 'CSE Undergraduate | Aspiring AI/ML Engineer',
    location: 'Nagpur, India',
    institution: 'Government College of Engineering, Nagpur',
    university: 'RTMNU',
    expectedGraduation: '2029',
    email: 'vnvkd24@gmail.com',
    heroStatement:
      'Building intelligent systems & turning ideas into impactful software.',
    heroSubtext:
      'CSE Undergraduate exploring AI/ML, software engineering & practical product builds.',
    portraitPath: '/images/vanshaj-profile.jpg',
    resumePath: null as string | null,
  },
  social: {
    github: 'https://github.com/VDCodez24',
    linkedin: 'https://www.linkedin.com/in/vanshaj-dudhe-3a3a3a386/',
    leetcode: 'https://leetcode.com/u/VDCodez_2409/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/vdcodez24',
    codechef: 'https://www.codechef.com/users/vdcodez_24',
    kaggle: 'https://www.kaggle.com/vanshajdudhe',
  },
  aboutArchitect: {
    title: 'About the Architect',
    subtitle: 'Hall of Identity Preview',
    bio: 'CSE undergraduate at GCOEN (RTMNU, 2029) bridging software engineering with AI/ML through hands-on prototypes and hackathons.',
    interests: [
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
      'Building Practical Products',
      'Problem-Solving',
      'Collaborative Technical Work',
    ],
    facts: [
      { label: 'Institution', value: 'Government College of Engineering, Nagpur' },
      { label: 'University', value: 'RTMNU (B.Tech CSE, Expected 2029)' },
      { label: 'Direction', value: 'Aspiring AI/ML Engineer' },
      { label: 'Location', value: 'Nagpur, India' },
    ],
  },
  featuredCreations: {
    title: 'Featured Creations',
    subtitle: 'Selected engineering builds & prototypes — Preview of the Creation Chamber',
    items: [
      {
        id: 'raktsetu-life-share',
        name: 'RaktSetu / Life Share',
        tagline: 'Intelligent blood-donation mobilisation and turnout coordination platform.',
        problem:
          'Blood-donation drives frequently face donor no-shows, uncoordinated reminders, and manual attendance tracking.',
        solution:
          'Designed an operational coordination system featuring donor registration and consent, attendance and turnout prediction, personalised multilingual reminders, waitlist recovery, QR-based attendance, and actual-vs-predicted turnout tracking.',
        contribution:
          'Collaborated with Team Epoch Zero on workflow design, mobilisation logic, and frontend presentation during a 24-hour hackathon.',
        stack: ['Python', 'Web UI', 'Turnout Prediction', 'QR Attendance'],
        status: 'Prototype / Hackathon',
        team: 'Team Epoch Zero',
        outcome: 'Runner-up (2nd Place) — HACKRONYX 2.0 (24-Hour Hackathon, SVPCET)',
        highlights: [
          'Donor registration & consent workflow',
          'Attendance & turnout prediction for drive planning',
          'Personalised multilingual reminders & waitlist recovery',
          'QR-based check-in & actual vs. predicted tracking',
        ],
        boundaryNote:
          'Focused on mobilisation and operational coordination rather than clinical decision-making.',
      },
      {
        id: 'seva-sathi',
        name: 'Seva Sathi',
        tagline: 'Unified blood donation coordination connecting donors, emergency requests, and inventory.',
        problem:
          'Donors, emergency patient families, hospitals, and blood banks often operate in separate systems without unified coordination.',
        solution:
          'Structured around three operational workflows: camp & donor mobilisation, hospital-verified emergency donor discovery, and FEFO blood-component inventory tracking.',
        contribution:
          'Creative development, research, frontend design, UI/UX enhancement, structuring, and deployment in a 4-member team.',
        stack: ['React', 'FastAPI', 'PostgreSQL', 'XGBoost', 'Vercel'],
        status: 'Deployed',
        team: '4-Member Team',
        outcome: 'Presented at AI Hackathon 2026 (Nirmaan Organisation / SVPCET, Nagpur)',
        githubUrl: 'https://github.com/VDCodez24/Seva-Sathi',
        liveUrl: 'https://seva-sathi-gray.vercel.app/',
        highlights: [
          'Camp micro-slot scheduling & waitlist promotion design',
          'Verified emergency request & progressive zonal matching',
          'FEFO expiry-aware inventory coordination',
          'Frontend UI/UX & Vercel deployment',
        ],
        boundaryNote:
          'Administrative coordination platform; advanced backend/ML components represent documented team architecture alongside the deployed web client.',
      },
      {
        id: 'infraroute-ai',
        name: 'InfraRoute AI',
        tagline: 'DeepTech & Central India Hackathon system concept.',
        problem:
          'Exploring intelligent routing and infrastructure coordination challenges.',
        solution:
          'Early-stage architectural concept preserved for future engineering validation and documentation.',
        contribution: 'Concept formulation and problem exploration.',
        stack: ['Concept Stage', 'AI/ML Exploration'],
        status: 'Concept',
        highlights: [
          'Preserved as a distinct concept record separate from deployed work',
        ],
      },
    ] satisfies PortfolioProject[],
  },
  explorations: {
    title: 'Current Explorations',
    subtitle: 'Experimental Laboratory Preview',
    groups: [
      {
        id: 'current-learning',
        number: '01',
        title: 'Current Learning',
        status: 'LEARNING',
        summary: 'CS, math & data-science foundations.',
        topics: ['Python & C++', 'NumPy & Pandas', 'MySQL & PostgreSQL'],
      },
      {
        id: 'technical-experiments',
        number: '02',
        title: 'Technical Experiments',
        status: 'BUILDING',
        summary: 'Interactive 3D web & hackathon prototypes.',
        topics: ['Next.js & Three.js', 'Data Pipelines', 'UI/UX'],
      },
      {
        id: 'research-interests',
        number: '03',
        title: 'Research Interests',
        status: 'EXPLORING',
        summary: 'Applied intelligence from first principles.',
        topics: ['ML & Deep Learning', 'NLP', 'Computer Vision'],
      },
      {
        id: 'future-exploration',
        number: '04',
        title: 'Future Exploration',
        status: 'PLANNED',
        summary: 'Upcoming lab prototypes & evaluations.',
        topics: ['AI Agents', 'MLOps', 'Civic AI'],
      },
    ] satisfies ExplorationGroup[],
  },
  milestones: {
    title: 'Milestones & Recognition',
    subtitle: 'Verified competitions, academic credentials, and certifications — Preview of the Hall of Recognition',
    items: [
      {
        id: 'ach-hackronyx',
        category: 'Achievement',
        period: 'Hackathon',
        title: 'HACKRONYX 2.0 — Runner-Up (2nd Place)',
        issuerOrEvent: '24-Hour Hackathon · SVPCET · Team Epoch Zero',
        description:
          'Runner-up recognition for the RaktSetu / Life Share blood-donation mobilisation prototype.',
      },
      {
        id: 'ach-gdgc',
        category: 'Achievement',
        period: 'Hackathon',
        title: 'GDGC Nagpur Hackathon — Top 10',
        issuerOrEvent: 'GDGC Nagpur',
        description:
          'Selected among the Top 10 teams in the GDGC Nagpur Hackathon.',
      },
      {
        id: 'ach-axis26',
        category: 'Achievement',
        period: '2026',
        title: "AXIS'26 Ideathon — Top 15",
        issuerOrEvent: 'VNIT · Team Celestia',
        description:
          "Placed in the Top 15 at the AXIS'26 Ideathon organised by VNIT.",
      },
      {
        id: 'cert-umich',
        category: 'Certification',
        period: 'Coursera',
        title: 'Introduction to Python Programming',
        issuerOrEvent: 'University of Michigan',
        description:
          'Verified completion of foundational Python programming coursework.',
        verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/9Y20V3QFMQ8W',
      },
      {
        id: 'cert-ibm',
        category: 'Certification',
        period: 'Credential',
        title: 'IBM Database Certification',
        issuerOrEvent: 'IBM',
        description:
          'Database fundamentals and relational schema design coursework.',
      },
    ] satisfies MilestoneItem[],
  },
} as const;
