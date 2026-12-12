export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  image: string;
  images?: string[];
  architectureHighlights: string[];
  role: string;
  status: 'DEPLOYED' | 'OPERATIONAL' | 'PRODUCTION';
}

export interface SkillItem {
  name: string;
  level?: string;
  focus: string;
  iconName: string;
  color?: string;
  proficiency?: number;
  tags?: string[];
}

export interface SkillCategory {
  category: string;
  code: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceProject {
  name: string;
  url: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  workMode: 'Remote' | 'On-site' | 'Hybrid';
  location: string;
  period: string;
  status: string;
  description: string;
  responsibilities: string[];
  projects?: ExperienceProject[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  highlights: string[];
  skillsGained: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  badgeCode: string;
  description: string;
  skills: string[];
  image: string;
}

export interface HudTelemetry {
  systemStatus: string;
  location: string;
  role: string;
  projectsCount: string;
  currentStatus: string;
  ping: number;
  uptime: string;
}

export interface WhatIDoItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  description: string;
  technologies: string[];
  icon: string;
  color: string;
  actionText: string;
}
