"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import type { ProjectItem } from "@/types/portfolio";

const CATEGORY_OPTIONS = [
  "All",
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Full Stack",
  "Cloud Computing",
  "Data Analytics",
] as const;

type FilterCategory = (typeof CATEGORY_OPTIONS)[number];

function matchesFilter(project: ProjectItem, filter: FilterCategory): boolean {
  if (filter === "All") return true;
  const hay = [
    project.category,
    project.tagline,
    project.description,
    ...project.tags,
  ]
    .join(" ")
    .toLowerCase();

  switch (filter) {
    case "Artificial Intelligence":
      return project.category === "ai-agents" || hay.includes("ai");
    case "Machine Learning":
      return hay.includes("machine learning") || hay.includes("scikit-learn") || project.category === "ml-analytics";
    case "Generative AI":
      return hay.includes("llm") || hay.includes("rag") || hay.includes("langgraph") || hay.includes("groq");
    case "Full Stack":
      return (
        project.category === "fullstack-cloud" ||
        hay.includes("react") ||
        hay.includes("fastapi") ||
        hay.includes("flask")
      );
    case "Cloud Computing":
      return (
        project.category === "fullstack-cloud" ||
        hay.includes("render") ||
        hay.includes("vercel") ||
        hay.includes("supabase") ||
        hay.includes("cloud")
      );
    case "Data Analytics":
      return (
        project.category === "ml-analytics" ||
        hay.includes("power bi") ||
        hay.includes("sql") ||
        hay.includes("analytics")
      );
  }
}

interface AcademicProjectsExplorerProps {
  projects: ProjectItem[];
}

/**
 * Interactive search, category filtering, "Try My Applications" launcher,
 * and detailed project cards reusing shared portfolio project data.
 */
export function AcademicProjectsExplorer({
  projects,
}: AcademicProjectsExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  const liveApps = useMemo(
    () => projects.filter((p) => Boolean(p.demoUrl)),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (!matchesFilter(project, selectedCategory)) return false;
      if (!q) return true;
      const searchable = [
        project.title,
        project.tagline,
        project.description,
        project.problemStatement,
        project.proposedSolution,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [projects, query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Try My Applications (Only verified live deployments) */}
      {liveApps.length > 0 && (
        <section className="rounded-2xl border border-[#FF7900]/35 bg-[var(--acad-bg-alt)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[var(--acad-text)]">
                Try My Applications
              </h2>
              <p className="mt-0.5 text-xs text-[var(--acad-muted)]">
                Verified live deployments available to open and test directly.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {liveApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs"
              >
                <div>
                  <h3 className="text-base font-bold text-[var(--acad-text)]">
                    {app.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#FF7900]">
                    {app.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--acad-text-body)]">
                    {app.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
                  {app.demoUrl && (
                    <a
                      href={app.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7900] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-[#e56d00]"
                    >
                      <span>Launch Application</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${app.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--acad-border)] px-3 py-2 text-xs font-semibold text-[var(--acad-text)] hover:border-[#FF7900]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search & Category Filter Controls */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--acad-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] py-2 pl-9 pr-3 text-sm text-[var(--acad-text)] placeholder:text-[var(--acad-muted)] focus:border-[#FF7900] focus:outline-none"
            />
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORY_OPTIONS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#0B132B] text-[#FF7900]"
                      : "border border-[var(--acad-border)] bg-[var(--acad-surface)] text-[var(--acad-text-body)] hover:border-[#FF7900]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-8 text-center text-sm text-[var(--acad-muted)]">
            No projects match your current search or category filter.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const screenshot = project.screenshots[0];
              return (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] shadow-xs"
                >
                  {screenshot && (
                    <div className="relative h-52 bg-slate-900">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        width={720}
                        height={420}
                        className="h-full w-full object-cover object-top"
                      />
                      {project.badge && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#0B132B]/90 px-3 py-1 text-[11px] font-semibold text-[#FF7900]">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--acad-text)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#FF7900]">
                        {project.tagline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--acad-text-body)]">
                        {project.description}
                      </p>

                      <div className="mt-3 space-y-1.5 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-3 text-xs text-[var(--acad-text-body)]">
                        <p>
                          <strong className="text-[var(--acad-text)]">
                            Problem:
                          </strong>{" "}
                          {project.problemStatement}
                        </p>
                        <p>
                          <strong className="text-[var(--acad-text)]">
                            Solution:
                          </strong>{" "}
                          {project.proposedSolution}
                        </p>
                        {project.architectureSummary && (
                          <p>
                            <strong className="text-[var(--acad-text)]">
                              Architecture:
                            </strong>{" "}
                            {project.architectureSummary}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 7).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-2 py-0.5 text-[11px] font-medium text-[var(--acad-text-body)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--acad-border)] pt-4">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172652]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#FF7900]" />
                      </Link>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--acad-border)] bg-[var(--acad-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--acad-text)] hover:border-[#FF7900]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7900] px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e56d00]"
                        >
                          <span>Launch Application</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
