export type Theme = 'light' | 'dark';

export interface StatItem {
  label: string;
  value: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  availability: string;
  location: string;
  email: string;
  headline: string;
  subheadline: string;
  about: string[];
  stats: StatItem[];
  socials: SocialLinks;
}

export type SkillCategory = 'Frontend' | 'Backend & Data' | 'Tooling & Cloud';

export interface SkillGroup {
  category: SkillCategory;
  items: string[];
}

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'UI/UX';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  tech: string[];
  gradient: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}
