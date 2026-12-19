"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { academicProfileConfig } from "@/data/academic-profile";

interface SearchResultItem {
  title: string;
  type: string;
  summary: string;
  href: string;
}

/**
 * Lightweight client-side internal search across academic pages, projects,
 * research explorations, skills, and published blogs.
 */
export function AcademicSiteSearch() {
  const [query, setQuery] = useState("");

  const index = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [
      {
        title: "About & Academic Journey",
        type: "Page",
        summary: "M.Sc. AI & ML at IIIT Lucknow, B.Sc. Mathematics, Teaching Assistant, IIT JAM 2025.",
        href: "/profile/about",
      },
      {
        title: "Research & Publications",
        type: "Page",
        summary: "Multi-Agent AI Research Assistant, RAG, Claim Verification, NLP, Deep Learning.",
        href: "/profile/research",
      },
      {
        title: "Projects & Live Applications",
        type: "Page",
        summary: "Full-stack AI projects, GitHub links, and Try My Applications.",
        href: "/profile/projects",
      },
      {
        title: "Blogs & Learning Resources",
        type: "Page",
        summary: "Technical articles and learning notes.",
        href: "/profile/blogs",
      },
      {
        title: "Photo Gallery",
        type: "Page",
        summary: "IIIT Lucknow campus and academic events.",
        href: "/profile/gallery",
      },
    ];

    for (const project of academicProfileConfig.projects) {
      items.push({
        title: project.title,
        type: "Project",
        summary: `${project.tagline} — ${project.tags.join(", ")}`,
        href: `/projects/${project.id}`,
      });
    }

    for (const res of academicProfileConfig.researchWork) {
      items.push({
        title: res.title,
        type: "Research",
        summary: res.summary,
        href: "/profile/research",
      });
    }

    for (const post of academicProfileConfig.blogPosts) {
      if (post.published) {
        items.push({
          title: post.title,
          type: "Blog",
          summary: post.summary,
          href: `/profile/blogs/${post.slug}`,
        });
      }
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [index, query]);

  return (
    <div className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6 shadow-xs">
      <h2 className="text-base font-bold text-[var(--acad-text)]">
        Search Academic Website
      </h2>
      <p className="mt-1 text-xs text-[var(--acad-muted)]">
        Quickly find projects, research areas, skills, or academic pages.
      </p>

      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--acad-muted)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. LangGraph, ManasBot, IIIT Lucknow, RAG..."
          aria-label="Search academic website"
          className="w-full rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] py-2.5 pl-9 pr-3 text-sm text-[var(--acad-text)] placeholder:text-[var(--acad-muted)] focus:border-[#FF7900] focus:outline-none"
        />
      </div>

      {query.trim().length > 0 && (
        <div className="mt-4 space-y-2">
          {results.length === 0 ? (
            <p className="text-xs text-[var(--acad-muted)]">
              No matching pages or projects found.
            </p>
          ) : (
            results.map((item) => (
              <Link
                key={`${item.type}-${item.title}`}
                href={item.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-3.5 py-2.5 transition-colors hover:border-[#FF7900]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--acad-pill-bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--acad-pill-text)]">
                      {item.type}
                    </span>
                    <span className="truncate text-xs font-bold text-[var(--acad-text)]">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-[var(--acad-muted)]">
                    {item.summary}
                  </p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
