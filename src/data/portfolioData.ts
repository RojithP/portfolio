import type {
  ExperienceItem,
  Profile,
  Project,
  SkillGroup,
} from '../types/portfolio';

export const profile: Profile = {
  name: 'Alex Morgan',
  handle: 'alexmorgan.dev',
  role: 'Full-Stack Developer & UI Engineer',
  availability: 'Available for new opportunities',
  location: 'San Francisco, CA (Remote friendly)',
  email: 'alex.morgan@example.com',
  headline: 'Building fast, accessible & thoughtful web products.',
  subheadline:
    'I specialize in React, TypeScript, and Node.js — turning complex product ideas into crisp, resilient interfaces and scalable APIs.',
  about: [
    'With 5+ years of experience shipping production web applications, I bridge the gap between design systems and backend architecture. I care deeply about performance budgets, clean abstractions, and intuitive user experiences.',
    'When I am not crafting interfaces or optimizing queries, I contribute to open-source developer tooling and write about frontend architecture.',
  ],
  stats: [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Shipped', value: '30+' },
    { label: 'Open Source Stars', value: '1.4k' },
  ],
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'REST & GraphQL'],
  },
  {
    category: 'Tooling & Cloud',
    items: ['Docker', 'GitHub Actions', 'AWS', 'Playwright', 'Vitest', 'Figma'],
  },
];

export const projects: Project[] = [
  {
    id: 'pulse-analytics',
    title: 'Pulse Analytics Dashboard',
    category: 'Full Stack',
    summary:
      'Real-time SaaS telemetry and cohort analytics platform with customizable widgets, role-based access, and sub-second query caching.',
    highlights: [
      'Reduced dashboard P95 load latency by 62% via Redis query caching',
      'Built keyboard-accessible data grid supporting 50k+ virtualized rows',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    gradient: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'craft-ui',
    title: 'CraftUI Component Kit',
    category: 'Frontend',
    summary:
      'Zero-dependency accessible React primitive library with WAI-ARIA compliance, CSS variable theming, and interactive documentation.',
    highlights: [
      '18+ composable primitives with full keyboard & screen-reader support',
      'Tree-shakeable ESM bundle under 12 kB gzipped',
    ],
    tech: ['React', 'Vite', 'CSS Modules', 'Vitest', 'Storybook'],
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'devflow-cli',
    title: 'DevFlow Workspace Sync',
    category: 'Full Stack',
    summary:
      'Collaborative environment and secrets manager for distributed engineering teams with encrypted local sync and audit trails.',
    highlights: [
      'End-to-end envelope encryption with WebCrypto & Argon2',
      'Git-hook integration for automatic schema validation',
    ],
    tech: ['Node.js', 'React', 'WebCrypto', 'Docker', 'SQLite'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 'lumina-studio',
    title: 'Lumina Design System',
    category: 'UI/UX',
    summary:
      'Multi-brand design token pipeline and Figma-to-CSS generator powering 4 customer-facing web applications.',
    highlights: [
      'Automated WCAG AA contrast checks in CI/CD',
      'Unified light, dark, and high-contrast token themes',
    ],
    tech: ['Design Tokens', 'Figma API', 'React', 'Style Dictionary'],
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Senior Frontend Engineer',
    company: 'Northstar Cloud',
    description:
      'Leading frontend architecture for the observability console, mentoring 5 engineers, and driving Core Web Vitals improvements across the platform.',
    tags: ['React', 'TypeScript', 'Design Systems'],
  },
  {
    period: '2021 — 2024',
    role: 'Full-Stack Developer',
    company: 'Linearity Labs',
    description:
      'Built customer onboarding flows, billing integrations, and real-time collaboration features used by 40k+ monthly active teams.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    period: '2019 — 2021',
    role: 'Software Engineer',
    company: 'PixelCraft Studio',
    description:
      'Developed responsive web apps, marketing sites, and interactive product prototypes for early-stage startups.',
    tags: ['JavaScript', 'CSS', 'REST APIs'],
  },
];
