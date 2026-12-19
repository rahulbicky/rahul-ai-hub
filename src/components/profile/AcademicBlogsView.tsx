"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
import type { BlogPostItem } from "@/data/academic-profile";

interface AcademicBlogsViewProps {
  posts: BlogPostItem[];
}

/**
 * Searchable, category-filtered blog directory with a clean empty state
 * when no published articles exist yet.
 */
export function AcademicBlogsView({ posts }: AcademicBlogsViewProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const publishedPosts = useMemo(
    () => posts.filter((p) => p.published),
    [posts]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedPosts.map((p) => p.category)));
    return ["All", ...unique];
  }, [publishedPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedPosts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [publishedPosts, query, category]);

  if (publishedPosts.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--acad-pill-bg)] text-[#FF7900]">
          <BookOpen className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[var(--acad-text)]">
          No Articles Published Yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--acad-muted)]">
          Technical articles, AI/ML study notes, and project engineering
          write-ups will appear here once published. Unpublished drafts remain
          private.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/profile/research"
            className="rounded-lg bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172652]"
          >
            Explore Research Work
          </Link>
          <Link
            href="/profile/projects"
            className="rounded-lg border border-[var(--acad-border)] bg-[var(--acad-surface)] px-4 py-2 text-xs font-semibold text-[var(--acad-text)] hover:border-[#FF7900]"
          >
            View Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] py-2 pl-9 pr-3 text-sm text-[var(--acad-text)] placeholder:text-[var(--acad-muted)] focus:border-[#FF7900] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-[#0B132B] text-[#FF7900]"
                  : "border border-[var(--acad-border)] bg-[var(--acad-surface)] text-[var(--acad-text-body)] hover:border-[#FF7900]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6 shadow-xs"
          >
            <div>
              <span className="rounded-full bg-[var(--acad-pill-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--acad-pill-text)]">
                {post.category}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[var(--acad-text)]">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--acad-text-body)]">
                {post.summary}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--acad-border)] pt-3 text-xs text-[var(--acad-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>
              <Link
                href={`/profile/blogs/${post.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-[#FF7900] hover:underline"
              >
                <span>Read</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
