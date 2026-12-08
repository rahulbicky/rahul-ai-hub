"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types/portfolio";

interface SkillGroupCardProps {
  group: SkillGroup;
  index: number;
}

function SkillGroupCard({ group, index }: SkillGroupCardProps) {
  return (
    <FadeIn delay={index * 0.08} className="h-full">
      <div className="glass-panel group flex h-full flex-col rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:border-[#FF7900]/50 hover:shadow-[0_0_28px_rgba(255,121,0,0.12)]">
        <div className="mb-5 flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
            <PortfolioIcon name={group.icon} className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              {group.category}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              {group.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {group.skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-sm text-gray-200 transition-colors hover:border-[#FF7900]/40 hover:bg-[#FF7900]/[0.06] hover:text-white"
            >
              <PortfolioIcon
                name={skill.icon}
                className="h-4 w-4 shrink-0 text-[#FF7900]"
              />
              <span className="truncate text-xs font-medium sm:text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

/**
 * Configurable Technical Skills grid section.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="relative py-14 sm:py-16">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core Stack & Engineering Capabilities"
            description="Technologies and domains spanning machine learning, natural language processing, software engineering, and cloud deployment."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <SkillGroupCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
