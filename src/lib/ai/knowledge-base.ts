import { aboutConfig } from "@/data/about";
import { educationItems } from "@/data/education";
import { featuredProjects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";
import type { KnowledgeDocument } from "@/lib/ai/types";

/**
 * Builds the verified portfolio knowledge base directly from existing
 * configuration files so there is zero data duplication or fabrication.
 */
export function buildPortfolioKnowledgeBase(): KnowledgeDocument[] {
  const docs: KnowledgeDocument[] = [];

  // 1. Personal Introduction & Overview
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
      "research",
      "enthusiast",
      "iiit",
      "lucknow",
      "interests",
    ],
    content: [
      `Name: ${siteConfig.name}`,
      `Role: ${siteConfig.title}`,
      `Summary: ${siteConfig.description}`,
      ...aboutConfig.paragraphs,
      `Focus Areas: ${aboutConfig.focusAreas
        .map((area) => `${area.title} (${area.description})`)
        .join("; ")}`,
    ].join("\n"),
  });

  // 2. Education
  for (const edu of educationItems) {
    const periodLine = edu.period ? `Duration: ${edu.period}` : null;
    const shortLine = edu.shortName ? `Short Name: ${edu.shortName}` : null;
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
        `Status: ${edu.status}`,
        `Highlights: ${edu.highlights.join("; ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  // 3. Technical Skills (grouped by category)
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
        `Skills: ${group.skills.map((s) => s.name).join(", ")}`,
      ].join("\n"),
    });
  }

  // 4. Featured Projects
  for (const project of featuredProjects) {
    const links = [
      project.repoUrl ? `GitHub: ${project.repoUrl}` : null,
      project.demoUrl ? `Live Demo: ${project.demoUrl}` : null,
    ].filter(Boolean);

    docs.push({
      id: `project-${project.id}`,
      title: project.title,
      category: "projects",
      sectionHref: "#projects",
      keywords: [
        "project",
        "projects",
        "built",
        "build",
        project.title.toLowerCase(),
        project.tagline.toLowerCase(),
        ...project.tags.map((t) => t.toLowerCase()),
      ],
      content: [
        `Project: ${project.title} (${project.tagline})`,
        `Description: ${project.description}`,
        `Problem Statement: ${project.problemStatement}`,
        `Proposed Solution: ${project.proposedSolution}`,
        `Key Features: ${project.keyFeatures.join("; ")}`,
        `Technology Stack: ${project.tags.join(", ")}`,
        ...links,
      ].join("\n"),
    });
  }

  // 5. Research Interests & Active Exploration
  docs.push({
    id: "research-interests",
    title: "Research Interests & Exploration",
    category: "research",
    sectionHref: "#research",
    keywords: [
      "research",
      "papers",
      "publications",
      "experiments",
      "nlp",
      "mlops",
      "inference",
      "explore",
    ],
    content: [
      "Note: No formal published papers are listed yet; the following reflects active research interests and ongoing exploration.",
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
      "social",
      "resume",
      "cv",
      "hire",
      "connect",
    ],
    content: [
      `Email: ${siteConfig.socials.email ?? "Not configured"}`,
      `GitHub: ${siteConfig.socials.githubUrl ?? "Not configured"}`,
      `LinkedIn: ${siteConfig.socials.linkedinUrl ?? "Not configured"}`,
      `Resume PDF: ${siteConfig.resumeUrl ?? "Not yet attached (configurable in portfolio settings)"}`,
    ].join("\n"),
  });

  return docs;
}
