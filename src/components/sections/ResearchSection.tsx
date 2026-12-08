"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, FlaskConical, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { researchItems } from "@/data/research";
import type { ResearchItem } from "@/types/portfolio";

type ResearchFilter = "all" | ResearchItem["category"];

const FILTERS: Array<{ key: ResearchFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "ongoing", label: "Ongoing Research" },
  { key: "publication", label: "Publications" },
  { key: "experiment", label: "Experiments" },
];

function getCategoryIcon(category: ResearchItem["category"]) {
  if (category === "publication") return BookOpen;
  if (category === "experiment") return FlaskConical;
  return Sparkles;
}

/**
 * Research section supporting ongoing research, publications, and experiments
 * without inventing papers or achievements.
 */
export function ResearchSection() {
  const [filter, setFilter] = useState<ResearchFilter>("all");

  const availableFilters = FILTERS.filter(
    (tab) =>
      tab.key === "all" ||
      researchItems.some((item) => item.category === tab.key)
  );

  const filtered =
    filter === "all"
      ? researchItems
      : researchItems.filter((item) => item.category === filter);

  return (
    <section id="research" className="relative py-14 sm:py-16">
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Research"
              title="Exploration, Experiments & Publications"
              description="Active research interests in NLP, machine learning systems, and cloud-scale inference."
            />
          </FadeIn>

          <div
            role="tablist"
            aria-label="Research categories"
            className="flex flex-wrap gap-2"
          >
            {availableFilters.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-[#FF7900] bg-[#FF7900]/15 text-[#FF7900] shadow-[0_0_18px_rgba(255,121,0,0.2)]"
                      : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-[#FF7900]/40 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <FadeIn>
            <div className="glass-panel rounded-2xl border border-dashed border-white/15 p-8 text-center">
              <BookOpen className="mx-auto mb-3 h-7 w-7 text-[#FF7900]" />
              <p className="text-sm font-medium text-white">
                No entries in this category yet
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Add verified publications, preprints, or experiment notes in{" "}
                <code className="font-mono text-[#FF7900]">
                  src/data/research.ts
                </code>
                .
              </p>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((item, index) => {
              const Icon = getCategoryIcon(item.category);
              return (
                <FadeIn key={item.id} delay={index * 0.07} className="h-full">
                  <article className="glass-panel group flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:border-[#FF7900]/50 hover:shadow-[0_0_28px_rgba(255,121,0,0.12)]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="rounded-full border border-[#FF7900]/30 bg-[#FF7900]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#FF7900]">
                            {item.status}
                          </span>
                        </div>

                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${item.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#FF7900]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-400">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 pt-2">
                      {item.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
