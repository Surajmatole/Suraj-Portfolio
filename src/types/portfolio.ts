export interface ProfileData {
  name: string;
  monogram: string;
  eyebrow: string;
  headline: string[];
  roleLine: string;
  supportingDescription: string;
  status: string;
  location: string;
  philosophy: string;
  careerObjective: string;
  resumeUrl: string;
  resumeIsPlaceholder: boolean;
  aboutParagraphs: string[];
  email: string;
  emailIsPlaceholder: boolean;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  linkedinUrl: string;
  linkedinIsPlaceholder: boolean;
}

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
  focusTag: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  subtitle: string;
  items: { name: string; note?: string }[];
}

export interface DsaTopic {
  index: string;
  title: string;
  status: 'Currently Learning' | 'Practicing';
  focus: string;
}

export type ProjectVisualType = 'jarvis' | 'resume';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  problemSolved: string;
  fullOverview: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  visualType: ProjectVisualType;
  visualCaption: string;
  statusLabel: string;
}

export interface JourneyMilestone {
  id: string;
  index: string;
  displayYear: string;
  period: string;
  kind: 'Education' | 'Internship';
  role: string;
  organization: string;
  location: string;
  highlightBadge?: string;
  summary: string;
  bullets?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  type: 'Certification' | 'Workshop';
  period: string;
  scoreBadge?: string;
  summary: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
