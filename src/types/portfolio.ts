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
  | "box"
  | "server"
  | "shield"
  | "globe"
  | "barChart";

export type AccentTone = "orange" | "cyan" | "purple" | "green" | "pink";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
}

export interface CollegeConfig {
  name: string;
  shortName: string;
  degree: string;
  period: string;
  logoPath: string | null;
}

export interface SiteConfig {
  firstName: string;
  lastName: string;
  name: string;
  shortBrand: string;
  title: string;
  description: string;
  profileImage: string;
  resumeUrl: string;
  socials: SocialLinks;
  college: CollegeConfig;
  heroTechBadges: string[];
  navItems: NavItem[];
}

export interface AboutConfig {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  experience: {
    role: string;
    organization: string;
    period: string;
    location: string;
    highlights: string[];
    skills: string[];
  };
  accomplishment: {
    title: string;
    detail: string;
  };
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "Client" | "API & Auth" | "AI & Orchestration" | "Data & Infra";
  role: string;
  details: string;
  status: "implemented" | "optional";
}

export interface ArchitectureDiagramSpec {
  subtitle: string;
  nodes: ArchitectureNode[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  badge?: "Flagship Project" | "Featured Project" | null;
  category: "ai-agents" | "fullstack-cloud" | "ml-analytics";
  isFlagship?: boolean;
  isFeatured?: boolean;
  description: string;
  businessUseCase?: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSummary?: string;
  frontendImplementation?: string;
  backendImplementation?: string;
  aiIntegration?: string;
  databaseArchitecture?: string;
  aiCapabilities?: string[];
  adminCapabilities?: string[];
  keyFeatures: string[];
  challenges?: string[];
  implementedSolutions?: string[];
  verifiedResults?: string[];
  futureImprovements?: string[];
  architectureDiagram?: ArchitectureDiagramSpec;
  icon: IconName;
  tags: string[];
  screenshots: Array<{ src: string; alt: string; caption?: string }>;
  repoUrl?: string | null;
  demoUrl?: string | null;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  usageSummary: string;
  usedIn: Array<{ id: string; title: string }>;
  icon: IconName;
  accent: AccentTone;
  skills: Array<{ name: string; icon: IconName }>;
}

export interface EngineeringHighlightItem {
  id: string;
  title: string;
  description: string;
  demonstratedIn: Array<{ id: string; title: string }>;
  icon: IconName;
  accent: AccentTone;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: AccentTone;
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
  location?: string;
  period?: string | null;
  grade?: string | null;
  status: string;
  logoPath?: string | null;
  highlights: string[];
}
