export const PROFILE = {
  name: 'Vishal Ghosh',
  role: 'Senior Data Scientist',
  currentCompany: 'o9 Solutions',
  educationShort: 'IIT (BHU), Varanasi',
  email: 'vishal.ghosh108@gmail.com',
  phoneDisplay: '+91 7991120062',
  phoneHref: 'tel:+917991120062',
  linkedin: 'https://www.linkedin.com/in/vishal-ghosh-235131117/',
  linkedinLabel: 'LinkedIn',
  github: 'https://github.com/kczny',
  githubLabel: 'GitHub',
  resumeFile: 'Vishal-Ghosh-CV.pdf',
  photo: 'images/profile.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'work' },
  { label: 'Contact', id: 'contact' },
] as const;

export const ABOUT = {
  bio:
    "Hi, I'm a Senior Data Scientist at o9 Solutions with a B.Tech from IIT (BHU), Varanasi. I have worked in data science for seven years. At heart, I'm a math and statistics enthusiast. I spend my time building solutions around demand forecasting, recommendation systems, generative AI, and supply chain optimization. Outside the world of data, I love to travel and understand new cultures.",
  problems: [
    'Demand forecasts that hold up after noise from regulatory changes and supply disruptions is removed',
    'OCR and RAG pipelines that turn scans and handwriting into answers you can trace to the source',
    'Shipment plans that balance cost, trade terms, and carbon',
  ],
} as const;

export const EDUCATION = [
  { degree: 'B.Tech', institute: 'IIT (BHU), Varanasi', year: '2019' },
  { degree: 'Class XII', institute: 'KIIT International School, Bhubaneswar', year: '2015' },
  { degree: 'Class X', institute: 'Delhi Public School, Jamshedpur', year: '2013' },
] as const;

export const SKILLS = [
  'Machine Learning',
  'Deep Learning',
  'NLP',
  'Computer Vision',
  'Time Series',
  'Optimization',
  'GenAI',
  'MLOps',
] as const;

export const EXPERIENCES = [
  {
    company: 'o9 Solutions',
    role: 'Senior Data Scientist',
    period: 'Nov 2025 to present',
    impact: 'Turning statistical models into demand forecasts that planners can tune and trust.',
  },
  {
    company: 'Sigmoid',
    role: 'Associate Lead Data Scientist',
    period: 'Feb 2021 to Oct 2025',
    impact: 'Open-source OCR saved about $55K in LLM costs.',
  },
  {
    company: 'BytesCare',
    role: 'Associate',
    period: 'Jul 2019 to Jan 2021',
    impact: 'Helped scale a startup that tracked piracy and automated copyright reporting.',
  },
] as const;

export interface Project {
  title: string;
  description: string;
  metric: string;
}

export const OTHER_PROJECTS: Project[] = [
  {
    title: 'Supply chain logistics optimizer',
    description:
      'Built a MILP model that groups LTL shipments into FTL over a configurable horizon, with a PyShiny tool for cost, trade terms, and carbon. Snowflake pipelines fed the production flow.',
    metric: 'Cost, trade terms, and carbon in one plan',
  },
  {
    title: 'D2C sales models',
    description:
      'Built classification and regression models for about 600 products. SHAP cut about 150 features to 60 drivers, and association rules refined bundles and discounts.',
    metric: 'About 20% MAPE, $50M+ revenue',
  },
  {
    title: 'Marketplace campaign optimization',
    description:
      'Modeled ROAS, CPC, and bid relationships across about 100 Amazon campaigns, and ranked more than 500 keywords with BM25, embeddings, and tree-based models.',
    metric: 'About 15% revenue uplift and 30% CTR lift',
  },
];
