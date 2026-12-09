"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engineeringHighlights } from "@/data/engineering";
import { skillGroups } from "@/data/skills";
import type { AccentTone, SkillGroup } from "@/types/portfolio";

const ACCENT_STYLES: Record<
  AccentTone,
  { badge: string; icon: string; hover: string }
> = {
  orange: {
    badge: "border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]",
    icon: "text-[#FF7900]",
    hover: "hover:border-[#FF7900]/45",
  },
  purple: {
    badge: "border-purple-400/35 bg-purple-400/10 text-purple-400",
    icon: "text-purple-400",
    hover: "hover:border-purple-400/45",
  },
  cyan: {
    badge: "border-cyan-400/35 bg-cyan-400/10 text-cyan-400",
    icon: "text-cyan-400",
    hover: "hover:border-cyan-400/45",
  },
  green: {
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-400",
    icon: "text-emerald-400",
    hover: "hover:border-emerald-400/45",
  },
  pink: {
    badge: "border-pink-400/35 bg-pink-400/10 text-pink-400",
    icon: "text-pink-400",
    hover: "hover:border-pink-400/45",
  },
};

function SkillGroupCard({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) {
  const styles = ACCENT_STYLES[group.accent];

  return (
    <FadeIn delay={index * 0.04} className="h-full">
      <div
        className={`glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-5 transition-colors duration-300 ${styles.hover}`}
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${styles.badge}`}
            >
              <PortfolioIcon name={group.icon} className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white sm:text-base">
                {group.category}
              </h3>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                {group.usageSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {group.skills.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1 text-[11px] font-medium text-slate-200"
              >
                <PortfolioIcon
                  name={skill.icon}
                  className={`h-3 w-3 shrink-0 ${styles.icon}`}
                />
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/8 pt-3">
          <span className="font-mono text-[10px] text-slate-500">Used in:</span>
          {group.usedIn.map((proj) => (
            <Link
              key={proj.id}
              href={`/projects/${proj.id}`}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-[#FF7900]/50 hover:text-[#FF7900]"
            >
              {proj.title}
            </Link>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

/**
 * Eight-category Technical Expertise grid showing how technologies were
 * actually used across projects, plus consolidated Engineering Highlights.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="relative py-14 sm:py-18">
      <Container className="space-y-12">
        <div className="space-y-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Technical Expertise"
              title="Eight Core Engineering Domains"
              description="Verified technologies connected directly to the projects where they were designed, built, and deployed."
            />
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group, index) => (
              <SkillGroupCard key={group.id} group={group} index={index} />
            ))}
          </div>
        </div>

        {/* Consolidated Engineering Highlights */}
        <div className="space-y-6 border-t border-white/10 pt-10">
          <FadeIn>
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF7900]">
                Engineering Highlights
              </p>
              <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                End-to-End Capabilities in Practice
              </h3>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringHighlights.map((item, idx) => {
              const styles = ACCENT_STYLES[item.accent];
              return (
                <FadeIn key={item.id} delay={idx * 0.04} className="h-full">
                  <div
                    className={`glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-5 transition-colors ${styles.hover}`}
                  >
                    <div className="space-y-3">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${styles.badge}`}
                      >
                        <PortfolioIcon name={item.icon} className="h-4 w-4" />
                      </div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                      {item.demonstratedIn.map((proj) => (
                        <Link
                          key={proj.id}
                          href={`/projects/${proj.id}`}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-[#FF7900]/50 hover:text-[#FF7900]"
                        >
                          {proj.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
