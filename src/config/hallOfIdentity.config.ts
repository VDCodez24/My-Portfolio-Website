export interface CompassBearing {
  id: string;
  label: string;
  angleRad: number;
  summary: string;
}

export const HALL_OF_IDENTITY_CONFIG = {
  chamber: {
    number: '01',
    name: 'THE HALL OF IDENTITY',
    subtitle: 'The Person Behind the Work',
    navLabel: 'Personal Story & Education',
    accentHex: '#b89a68',
  },
  identityRecord: {
    publicName: 'VANSHAJ DUDHE',
    fullName: 'Vanshaj VijayKumar Dudhe',
    headline: 'CSE Undergraduate | Aspiring AI/ML Engineer',
    location: 'Nagpur, India',
    intro: 'Exploring intelligent systems and building technology through practical engineering.',
    supporting:
      'Computer Science student at Government College of Engineering, Nagpur, interested in AI/ML, software engineering and practical product development.',
  },
  personalStory: {
    heading: 'The Manuscript Gallery',
    subheading: 'Personal Story',
    // Concise ~62-word verified personal story
    summary:
      'I am a Computer Science and Engineering undergraduate at Government College of Engineering, Nagpur (RTMNU), focused on Artificial Intelligence, Machine Learning, and software engineering. Rather than treating theory in isolation, I learn through practical implementation—building end-to-end prototypes and collaborating in hackathons like Seva Sathi and RaktSetu / Life Share to turn ideas into useful technology.',
    highlights: [
      'B.Tech CSE undergraduate at GCOEN, Nagpur (RTMNU, 2029)',
      'Core foundations in C, C++, Python, SQL & web development',
      'Hands-on learning through hackathons & team prototypes',
      'Focused on practical, impact-driven engineering',
    ],
    editablePhilosophyPrompt:
      'Additional personal motto or philosophy notes can be added in src/config/hallOfIdentity.config.ts.',
  },
  portraitAlcove: {
    heading: 'The Portrait Alcove',
    imagePath: '/images/vanshaj-profile.jpg',
    alt: 'Portrait of Vanshaj VijayKumar Dudhe',
    captionTitle: 'Vanshaj Dudhe',
    captionSubtitle: 'CSE Undergraduate • Nagpur, India • Aspiring AI/ML Engineer',
    note: 'Authentic photograph preserved in natural proportions without synthetic alteration.',
  },
  academicArchive: {
    heading: 'The Academic Archive',
    cards: [
      { label: 'Institution', value: 'GCOEN, Nagpur' },
      { label: 'Degree', value: 'B.Tech / Computer Science and Engineering' },
      { label: 'University', value: 'RTMNU' },
      { label: 'Graduation', value: '2029' },
    ],
    note: 'Complete semester-by-semester progression and milestones live in the Celestial Observatory.',
  },
  personalCompass: {
    heading: 'The Personal Compass',
    subheading: 'Interests & Future Direction',
    bearings: [
      {
        id: 'ai',
        label: 'Artificial Intelligence',
        angleRad: 0.0,
        summary: 'Exploring how intelligent systems reason and assist with real-world coordination.',
      },
      {
        id: 'ml',
        label: 'Machine Learning',
        angleRad: Math.PI * 0.4,
        summary: 'Building foundations in Python data analysis, feature modelling, and evaluation.',
      },
      {
        id: 'swe',
        label: 'Software Engineering',
        angleRad: Math.PI * 0.8,
        summary: 'Structuring clean, maintainable frontend and backend architectures.',
      },
      {
        id: 'ps',
        label: 'Problem Solving',
        angleRad: Math.PI * 1.2,
        summary: 'Practising algorithmic thinking in C, C++, and Python.',
      },
      {
        id: 'prod',
        label: 'Practical Product Development',
        angleRad: Math.PI * 1.6,
        summary: 'Turning technical concepts into usable web applications and prototypes.',
      },
    ] satisfies CompassBearing[],
    futureDirection: {
      title: 'ASPIRING AI/ML ENGINEER',
      line: 'Developing practical engineering capabilities in intelligent systems, machine learning and software development.',
    },
  },
} as const;
