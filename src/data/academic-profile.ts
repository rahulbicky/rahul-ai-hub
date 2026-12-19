import { aboutConfig } from "./about";
import { educationItems } from "./education";
import { allProjects } from "./projects";
import { researchItems } from "./research";
import { siteConfig } from "./site";
import { skillGroups } from "./skills";

export interface SocialPlatformEntry {
  id:
    | "portfolio"
    | "github"
    | "linkedin"
    | "instagram"
    | "facebook"
    | "leetcode"
    | "email"
    | "resume"
    | "youtube"
    | "x"
    | "googleScholar"
    | "researchGate"
    | "orcid";
  label: string;
  href: string;
  external?: boolean;
  isResume?: boolean;
}

export interface AcademicUpdateItem {
  id: string;
  category:
    | "Working On"
    | "Project"
    | "Achievement"
    | "Research"
    | "Certification"
    | "Article";
  title: string;
  description: string;
  date: string;
  href?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: string;
  pdfUrl?: string;
  externalUrl?: string;
  isPublic: boolean;
}

export interface AcademicDocumentItem {
  id: string;
  title: string;
  type: "Thesis" | "Report" | "Notes" | "Presentation";
  description: string;
  pdfUrl: string;
  isPublic: boolean;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  published: boolean;
  content: string;
}

export type GalleryCategory =
  | "College Events"
  | "Seminars"
  | "Workshops"
  | "Conferences"
  | "Hackathons"
  | "Achievements"
  | "Campus Memories";

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  caption: string;
  date: string;
  approved: boolean;
}

/**
 * Centralized configuration for the Personal Academic Website (/profile/*).
 * Reuses verified data from existing portfolio files to avoid duplication.
 */
export const academicProfileConfig = {
  profileBadge: "Personal Academic Website",
  shortBrand: siteConfig.shortBrand,
  name: siteConfig.name,
  degreeShort: "M.Sc. AI & Machine Learning",
  institution: "Indian Institute of Information Technology, Lucknow",
  institutionShort: "IIIT Lucknow (IIITL)",
  position: "Teaching Assistant",
  department: "Information Technology",
  programme: "Artificial Intelligence and Machine Learning",
  academicDuration: "2025–2027",
  location: "Lucknow, Uttar Pradesh, India",
  lastUpdated: "December 2026",

  shortIntro:
    "Graduate student and Teaching Assistant at IIIT Lucknow exploring multi-agent AI systems, retrieval-augmented generation, and full-stack cloud software.",

  careerObjective:
    "To advance applied research in reliable Generative AI, multi-agent reasoning, and claim-verified retrieval systems while engineering scalable full-stack software that bridges research prototypes with real-world usability.",

  currentLearning: [
    "Multi-agent orchestration and neuro-symbolic claim verification",
    "Low-latency FastAPI SSE streaming and isolated vector retrieval",
    "Full-stack Next.js App Router, TypeScript, and PostgreSQL/pgvector architectures",
  ],

  profileImage: siteConfig.profileImage,
  profileImageAlt: "Rahul Kumar, M.Sc. AI & ML Student and Teaching Assistant at IIIT Lucknow",
  campusImage: "/images/iiit-lucknow-campus.jpg",
  campusImageAlt: "Indian Institute of Information Technology, Lucknow (IIITL) campus",
  collegeLogo: siteConfig.college.logoPath,
  collegeLogoAlt: "IIIT Lucknow official logo",
  resumeUrl: siteConfig.resumeUrl,
  socials: siteConfig.socials,

  /**
   * All supported social platforms.
   * Empty href values are automatically hidden until valid URLs are added.
   */
  socialPlatforms: [
    {
      id: "portfolio",
      label: "Personal Portfolio",
      href: "/",
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      href: siteConfig.socials.githubUrl,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: siteConfig.socials.linkedinUrl,
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/rahulbicky18/",
      external: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/rahul.kumar.382703/",
      external: true,
    },
    {
      id: "leetcode",
      label: "LeetCode",
      href: siteConfig.socials.leetcodeUrl,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:${siteConfig.socials.email}`,
      external: false,
    },
    {
      id: "resume",
      label: "Resume",
      href: siteConfig.resumeUrl,
      external: false,
      isResume: true,
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "",
      external: true,
    },
    {
      id: "x",
      label: "X / Twitter",
      href: "",
      external: true,
    },
    {
      id: "googleScholar",
      label: "Google Scholar",
      href: "",
      external: true,
    },
    {
      id: "researchGate",
      label: "ResearchGate",
      href: "",
      external: true,
    },
    {
      id: "orcid",
      label: "ORCID",
      href: "",
      external: true,
    },
  ] satisfies SocialPlatformEntry[],

  researchInterests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Natural Language Processing",
    "Multi-Agent AI Systems",
    "Retrieval-Augmented Generation",
    "AI Automation",
    "Cloud Computing",
  ],

  /**
   * Verified latest updates (max 3 shown on /profile homepage; hidden if empty).
   */
  latestUpdates: [
    {
      id: "iiitl-msc-ta",
      category: "Research",
      title: "M.Sc. AI & ML & Teaching Assistantship at IIIT Lucknow",
      description:
        "Conducting ML, Deep Learning, and Probability & Statistics tutorials while researching agentic RAG and claim verification.",
      date: "2025 – Present",
      href: "/profile/about",
    },
    {
      id: "multi-agent-research-assistant",
      category: "Project",
      title: "Multi-Agent AI Research Assistant",
      description:
        "Built LangGraph StateGraph routing with per-thread FAISS RAG, neuro-symbolic claim verification, and contextual follow-up chat.",
      date: "2026",
      href: "/profile/projects",
    },
    {
      id: "iit-jam-2025",
      category: "Achievement",
      title: "Qualified IIT JAM 2025 (Mathematics)",
      description:
        "Ranked among the Top 10% of candidates nationwide in IIT JAM 2025 Mathematics.",
      date: "2025",
      href: "/profile/about",
    },
  ] satisfies AcademicUpdateItem[],

  /**
   * Publications & Academic Documents.
   * Only items with isPublic: true are displayed publicly.
   */
  publications: [] as PublicationItem[],
  academicDocuments: [] as AcademicDocumentItem[],

  /**
   * Technical Blog Posts.
   * Only items with published: true are displayed publicly.
   */
  blogPosts: [] as BlogPostItem[],

  /**
   * Personal Photo Gallery.
   * Only items with approved: true are displayed publicly.
   */
  galleryItems: [
    {
      id: "iiitl-campus",
      title: "IIIT Lucknow Campus",
      category: "Campus Memories",
      src: "/images/iiit-lucknow-campus.jpg",
      alt: "Indian Institute of Information Technology, Lucknow campus",
      caption: "Indian Institute of Information Technology, Lucknow (IIITL)",
      date: "2025",
      approved: true,
    },
  ] satisfies GalleryPhotoItem[],

  /**
   * Certifications (only add verified certifications).
   */
  certifications: [] as Array<{
    id: string;
    title: string;
    issuer: string;
    date: string;
    credentialUrl?: string;
  }>,

  seo: {
    homeTitle: "Rahul Kumar | IIIT Lucknow (IIITL)",
    description:
      "Personal academic website of Rahul Kumar, M.Sc. AI & Machine Learning student and Teaching Assistant at IIIT Lucknow (IIITL). Explore academic journey, AI/ML research, projects, publications, and résumé.",
    keywords: [
      "Rahul Kumar IIITL",
      "Rahul Kumar IIIT Lucknow",
      "Rahul Kumar AI ML",
      "Rahul Kumar AI Engineer",
      "Rahul Kumar Portfolio",
      "Rahul Bicky",
    ],
  },

  // Reused verified portfolio datasets
  about: aboutConfig,
  education: educationItems,
  researchWork: researchItems,
  skills: skillGroups,
  projects: allProjects,
};
