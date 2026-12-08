export type IconName =
  | "brain"
  | "sparkles"
  | "cloud"
  | "flask"
  | "bot"
  | "message"
  | "code"
  | "cpu"
  | "database"
  | "terminal"
  | "layers"
  | "workflow"
  | "gitBranch"
  | "box";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export interface HeroFloatingItem {
  label: string;
  subtitle: string;
  icon: IconName;
}

export interface SiteConfig {
  firstName: string;
  lastName: string;
  name: string;
  shortBrand: string;
  title: string;
  description: string;
  profileImage: string;
  resumeUrl: string | null;
  socials: SocialLinks;
  navItems: NavItem[];
  floatingHighlights: HeroFloatingItem[];
}

export interface AboutDetail {
  label: string;
  value: string;
}

export interface AboutConfig {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  focusAreas: Array<{
    title: string;
    description: string;
    icon: IconName;
  }>;
  personalDetails: AboutDetail[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  icon: IconName;
  tags: string[];
  screenshot?: string | null;
  repoUrl?: string | null;
  demoUrl?: string | null;
}

export interface SkillItem {
  name: string;
  icon: IconName;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  icon: IconName;
  skills: SkillItem[];
}

export interface ResearchItem {
  id: string;
  title: string;
  category: "ongoing" | "publication" | "experiment";
  status: string;
  summary: string;
  focusTags: string[];
  link?: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  shortName?: string;
  period?: string | null;
  status: string;
  highlights: string[];
}
