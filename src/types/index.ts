export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category?: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  image: string;
  images?: string[];
  architectureHighlights: string[];
  role: string;
  status: 'DEPLOYED' | 'OPERATIONAL' | 'PRODUCTION';
  featured?: boolean;
  visible?: boolean;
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

export interface CmsSkillItem {
  id: string;
  name: string;
  category: 'FULL_STACK' | 'TOOLS_DEPLOYMENT';
  iconName: string;
  color?: string;
  visible?: boolean;
}

export interface ExperienceProject {
  name: string;
  url: string;
}

export interface ExperienceItem {
  id?: string;
  company: string;
  logoUrl?: string;
  position: string;
  workMode: 'Remote' | 'On-site' | 'Hybrid';
  location: string;
  period: string;
  status: string;
  description: string;
  responsibilities: string[];
  projects?: ExperienceProject[];
  technologies: string[];
  visible?: boolean;
}

export interface EducationItem {
  id?: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  highlights: string[];
  skillsGained: string[];
  visible?: boolean;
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
  pdfUrl?: string;
  visible?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  iconName: string;
  visible?: boolean;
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

export interface HeroMetricItem {
  id: string;
  value: string;
  label: string;
  iconName?: string;
}

export interface AboutSectionConfig {
  heading: string;
  paragraphs: string[];
  primaryCtaText: string;
  secondaryCtaText: string;
  downloadCvText: string;
  viewResumeText: string;
  metrics: Array<{ value: string; labelLine1: string; labelLine2: string }>;
}

export interface ContactSectionConfig {
  heading: string;
  formHeading: string;
  address: string;
  pinCode: string;
  phones: Array<{ label: string; number: string; raw: string }>;
  personalEmail: string;
  supportEmail: string;
  instagram: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  socialNoteLine1: string;
  socialNoteLine2: string;
  responseTimeText: string;
  newsletterDefault: boolean;
}

export interface FooterConfig {
  roleSubtitle: string;
  statusText: string;
  locationText: string;
  availabilityText: string;
  architectureText: string;
  copyrightName: string;
  showSoundToggle: boolean;
  showAdminLink: boolean;
}

export interface NavItemConfig {
  id: string;
  number: string;
  label: string;
  visible?: boolean;
}

export type SectionKey =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'education'
  | 'certificates'
  | 'contact';

export interface UiSettings {
  colorMode: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  fontFamily: 'modern' | 'inter' | 'poppins' | 'space' | 'mono';
  fontScale: number;
  buttonStyle: 'rounded' | 'pill' | 'sharp';
  cardStyle: 'elevated' | 'bordered' | 'glass';
  borderRadius: number;
  sectionSpacing: 'compact' | 'normal' | 'spacious';
  containerWidth: 'standard' | 'wide' | 'full';
  animationsEnabled: boolean;
  smokeCursorEnabled: boolean;
  introLoaderEnabled: boolean;
  navbarStyle: 'solid' | 'glass' | 'minimal';
  footerStyle: 'dark' | 'light' | 'accent';
  sectionOrder: SectionKey[];
  sectionVisibility: Record<SectionKey, boolean>;
}

export type MediaCategory = 'profile' | 'projects' | 'certificates' | 'backgrounds' | 'general';

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'pdf';
  mimeType: string;
  size: number;
  category: MediaCategory;
  cloudinaryPublicId?: string;
  resourceType?: 'image' | 'raw';
  storageProvider?: 'cloudinary' | 'local' | 'mongodb';
  uploadedAt: string;
}

export interface PortfolioSnapshot {
  personalInfo: Record<string, any>;
  heroMetrics?: HeroMetricItem[];
  about: AboutSectionConfig;
  cmsSkills: CmsSkillItem[];
  projects: Project[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
  services: ServiceItem[];
  contact: ContactSectionConfig;
  footer: FooterConfig;
  navigation: NavItemConfig[];
  brand: {
    titlePrimary: string;
    titleAccent: string;
    logoUrl: string;
  };
  uiSettings: UiSettings;
  mediaLibrary?: MediaAsset[];
  publishedVersion?: number;
  publishedAt?: string;
  updatedAt?: string;
}
