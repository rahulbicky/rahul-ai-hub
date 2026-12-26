import type { Metadata } from "next";
import { AcademicProjectsExplorer } from "@/components/profile/AcademicProjectsExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "Projects & Live Applications | Rahul Kumar | IIITL",
  },
  description:
    "Explore AI/ML, Multi-Agent RAG, full-stack, and cloud projects built by Rahul Kumar, including Multi-Agent AI Research Assistant, ManasBot, and FutureBox.",
  alternates: {
    canonical: "/profile/projects",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/profile/projects`,
    title: "Projects & Live Applications | Rahul Kumar | IIITL",
    description:
      "Search and explore AI/ML, Generative AI, and full-stack projects with case studies and verified live deployments.",
  },
};

export default function AcademicProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "Projects", href: "/profile/projects" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          Engineering &amp; AI Systems
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          Projects &amp; Live Applications
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          Full-stack AI systems, multi-agent RAG workflows, and cloud-deployed
          applications built with Python, FastAPI, LangGraph, React, Next.js,
          and PostgreSQL.
        </p>
      </header>

      <AcademicProjectsExplorer projects={academicProfileConfig.projects} />
    </div>
  );
}
