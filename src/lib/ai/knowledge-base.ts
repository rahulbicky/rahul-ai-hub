import { aboutConfig } from "@/data/about";
import { academicProfileConfig } from "@/data/academic-profile";
import { educationItems } from "@/data/education";
import { engineeringHighlights } from "@/data/engineering";
import { allProjects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";
import type { KnowledgeDocument } from "@/lib/ai/types";

/**
 * Builds the verified portfolio knowledge base directly from existing
 * configuration files (and verified resume details) without exposing
 * private identifiers such as phone numbers or student roll IDs.
 */
export function buildPortfolioKnowledgeBase(): KnowledgeDocument[] {
  const docs: KnowledgeDocument[] = [];

  // 1. Personal Introduction, Experience & Accomplishment
  docs.push({
    id: "about-rahul-kumar",
    title: "About Rahul Kumar",
    category: "about",
    sectionHref: "#about",
    keywords: [
      "rahul",
      "kumar",
      "who",
      "about",
      "bio",
      "engineer",
      "developer",
      "fullstack",
      "research",
      "iiit",
      "lucknow",
      "teaching",
      "assistant",
      "jam",
      "rank",
    ],
    content: [
      `Name: ${siteConfig.name}`,
      `Role: ${siteConfig.title}`,
      `Position: ${academicProfileConfig.position}`,
      `Institution: ${academicProfileConfig.institution} (${academicProfileConfig.institutionShort})`,
      `Department: ${academicProfileConfig.department}`,
      `Programme: M.Sc. in ${academicProfileConfig.programme} (${academicProfileConfig.academicDuration})`,
      `Summary: ${siteConfig.description}`,
      ...aboutConfig.paragraphs,
      `Career Objective: ${academicProfileConfig.careerObjective}`,
      `Current Learning: ${academicProfileConfig.currentLearning.join("; ")}`,
      `Academic Experience: ${aboutConfig.experience.role} at ${aboutConfig.experience.organization} (${aboutConfig.experience.period}, ${aboutConfig.experience.location}) — ${aboutConfig.experience.highlights.join(" ")}`,
      `Accomplishment: ${aboutConfig.accomplishment.title} — ${aboutConfig.accomplishment.detail}`,
      `Capabilities: ${engineeringHighlights.map((c) => c.title).join(", ")}`,
    ].join("\n"),
  });

  // 1b. Personal Academic Website (/profile)
  docs.push({
    id: "academic-website-profile",
    title: "Personal Academic Website (/profile)",
    category: "about",
    sectionHref: "/profile",
    keywords: [
      "academic",
      "profile",
      "website",
      "iiitl",
      "iiit",
      "lucknow",
      "department",
      "information",
      "technology",
      "blogs",
      "gallery",
      "updates",
    ],
    content: [
      `Platform Overview: Rahul AI Hub — AI-powered personal engineering platform built with Next.js, TypeScript, Tailwind CSS, and Groq LLM integration demonstrating Full-Stack Development, Agentic AI, RAG, Reinforcement Learning, API Security, and Production Deployment.`,
      `Academic Website Home: /profile (${academicProfileConfig.seo.homeTitle})`,
      `Academic Pages: About & Journey (/profile/about), Research & Publications (/profile/research), Projects & Live Applications (/profile/projects), Blogs (/profile/blogs), Photo Gallery (/profile/gallery), Contact & Profiles (/profile/contact)`,
      `Engineering Platform Hubs: Recruiter Hub (/recruiter), AI Resume Matcher (/recruiter/match), AI Playground with 7 interactive ML/AI experiments including Sentiment, Claim Verification, RAG Simulator, Multi-Agent Simulation, Browser Q-Learning Gridworld, Summarizer, and Prompt Lab (/playground), AI Research Lab (/lab), Interactive Knowledge Graph (/explore), Global Command Palette (Ctrl+K / Cmd+K), and Ask Rahul AI Recruiter/Technical modes`,
      `Latest Updates: ${academicProfileConfig.latestUpdates.map((u) => `[${u.category}] ${u.title} (${u.date}): ${u.description}`).join("; ")}`,
    ].join("\n"),
  });

  // 2. Education
  for (const edu of educationItems) {
    const periodLine = edu.period ? `Duration: ${edu.period}` : null;
    const shortLine = edu.shortName ? `Short Name: ${edu.shortName}` : null;
    const gradeLine = edu.grade ? `Grade: ${edu.grade}` : null;
    docs.push({
      id: `education-${edu.id}`,
      title: `${edu.degree} in ${edu.field}`,
      category: "education",
      sectionHref: "#education",
      keywords: [
        "education",
        "degree",
        "university",
        "college",
        "academic",
        "study",
        "background",
        "cgpa",
        edu.degree.toLowerCase(),
        edu.field.toLowerCase(),
        edu.institution.toLowerCase(),
        ...(edu.shortName ? [edu.shortName.toLowerCase()] : []),
      ],
      content: [
        `Degree: ${edu.degree}`,
        `Specialization: ${edu.field}`,
        `Institution: ${edu.institution}`,
        shortLine,
        periodLine,
        gradeLine,
        `Status: ${edu.status}`,
        `Highlights: ${edu.highlights.join("; ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  // 3. Technical Skills (6 categories)
  for (const group of skillGroups) {
    docs.push({
      id: `skills-${group.id}`,
      title: `Technical Skills — ${group.category}`,
      category: "skills",
      sectionHref: "#skills",
      keywords: [
        "skill",
        "skills",
        "tech",
        "stack",
        "technology",
        "technologies",
        "tools",
        "frameworks",
        group.category.toLowerCase(),
        ...group.skills.map((s) => s.name.toLowerCase()),
      ],
      content: [
        `Category: ${group.category}`,
        `Overview: ${group.description}`,
        `Applied Usage: ${group.usageSummary}`,
        `Skills: ${group.skills.map((s) => s.name).join(", ")}`,
        `Used In: ${group.usedIn.map((p) => `${p.title} (/projects/${p.id})`).join(", ")}`,
      ].join("\n"),
    });
  }

  // 4. All Verified Projects (Flagship, Featured & Additional)
  for (const project of allProjects) {
    const links = [
      project.repoUrl ? `GitHub: ${project.repoUrl}` : null,
      project.demoUrl ? `Live Demo: ${project.demoUrl}` : null,
    ].filter(Boolean);

    docs.push({
      id: `project-${project.id}`,
      title: project.title,
      category: "projects",
      sectionHref: `/projects/${project.id}`,
      keywords: [
        "project",
        "projects",
        "built",
        "build",
        "architecture",
        "case",
        "study",
        project.title.toLowerCase(),
        project.tagline.toLowerCase(),
        ...project.tags.map((t) => t.toLowerCase()),
      ],
      content: [
        `Project: ${project.title} (${project.tagline})${project.badge ? ` [${project.badge}]` : ""}`,
        `Case Study URL: /projects/${project.id}`,
        `Description: ${project.description}`,
        project.businessUseCase ? `Use Case: ${project.businessUseCase}` : null,
        `Problem Statement: ${project.problemStatement}`,
        `Proposed Solution: ${project.proposedSolution}`,
        project.architectureSummary
          ? `Architecture: ${project.architectureSummary}`
          : null,
        project.frontendImplementation
          ? `Frontend: ${project.frontendImplementation}`
          : null,
        project.backendImplementation
          ? `Backend: ${project.backendImplementation}`
          : null,
        project.aiIntegration
          ? `AI & LLM Integration: ${project.aiIntegration}`
          : null,
        project.databaseArchitecture
          ? `Database & Storage: ${project.databaseArchitecture}`
          : null,
        project.aiCapabilities
          ? `AI Capabilities: ${project.aiCapabilities.join("; ")}`
          : null,
        project.adminCapabilities
          ? `Admin/Seller Portals: ${project.adminCapabilities.join("; ")}`
          : null,
        project.verifiedResults
          ? `Verified Results: ${project.verifiedResults.join("; ")}`
          : null,
        `Key Features: ${project.keyFeatures.join("; ")}`,
        `Technology Stack: ${project.tags.join(", ")}`,
        ...links,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  // 5. Research Interests & Active Exploration
  docs.push({
    id: "research-interests",
    title: "Research Interests & Exploration",
    category: "research",
    sectionHref: "/profile/research",
    keywords: [
      "research",
      "papers",
      "publications",
      "experiments",
      "nlp",
      "rag",
      "agentic",
      "inference",
      "explore",
    ],
    content: [
      `Research Areas: ${academicProfileConfig.researchInterests.join(", ")}`,
      `Academic Research Page: /profile/research`,
      "Note: No formal published journal or conference papers are listed yet; the following reflects active research interests and ongoing engineering exploration.",
      ...researchItems.map(
        (item) =>
          `${item.title} [${item.status}]: ${item.summary} (Tags: ${item.focusTags.join(", ")})`
      ),
    ].join("\n"),
  });

  // 6. Contact, Social Links & Resume
  docs.push({
    id: "contact-and-links",
    title: "Contact, Social Links & Resume",
    category: "contact",
    sectionHref: "#contact",
    keywords: [
      "contact",
      "email",
      "reach",
      "github",
      "linkedin",
      "leetcode",
      "coding",
      "dsa",
      "social",
      "resume",
      "cv",
      "download",
      "hire",
      "connect",
      "instagram",
      "facebook",
    ],
    content: [
      `Email: ${siteConfig.socials.email}`,
      `Academic Profile: /profile`,
      `Academic Contact Page: /profile/contact`,
      ...academicProfileConfig.socialPlatforms
        .filter((p) => p.href.trim().length > 0 && p.id !== "email")
        .map((p) => `${p.label}: ${p.href}`),
    ].join("\n"),
  });

  return docs;
}
