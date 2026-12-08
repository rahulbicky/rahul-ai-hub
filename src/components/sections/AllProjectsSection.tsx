"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { allProjects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";

type ProjectFilter = "all" | ProjectItem["category"];

const FILTERS: Array<{ key: ProjectFilter; label: string }> = [
  { key: "all", label: "All Projects" },
  { key: "ai-agents", label: "AI & Agents" },
  { key: "fullstack-cloud", label: "Full Stack & Cloud" },
  { key: "ml-analytics", label: "ML & Analytics" },
];

/**
 * Filterable directory of all verified portfolio projects linking to case study pages.
 */
export function AllProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const visible =
    filter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <section id="all-projects" className="relative py-14 sm:py-16">
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Project Directory"
              title="All Projects"
              description="Complete catalog of AI, full-stack, machine learning, and data analytics work."
            />
          </FadeIn>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#FF7900] bg-[#FF7900]/15 text-[#FF7900]"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 0.05} className="h-full">
              <article className="glass-panel group flex h-full flex-col justify-between rounded-2xl border border-white/10 p-5 transition-colors hover:border-[#FF7900]/45">
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
                      <PortfolioIcon name={project.icon} className="h-5 w-5" />
                    </div>
                    {project.badge && (
                      <span className="rounded-full border border-[#FF7900]/35 bg-[#FF7900]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#FF7900]">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#FF7900]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="space-y-1">
                    {project.keyFeatures.slice(0, 2).map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-xs text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-3.5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-200 hover:border-[#FF7900]/55 hover:text-[#FF7900]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#FF7900]/40 bg-[#FF7900]/10 px-2.5 py-1.5 text-xs text-[#FF7900]"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.id}`}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#FF7900] hover:text-slate-950"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
