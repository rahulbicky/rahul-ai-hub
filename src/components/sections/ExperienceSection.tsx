"use client";

import { BookOpen, Calendar, MapPin } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { CollegeLogo } from "@/components/ui/CollegeLogo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutConfig } from "@/data/about";
import { siteConfig } from "@/data/site";

/**
 * Dedicated Professional Experience section highlighting verified Teaching Assistant
 * work at IIIT Lucknow.
 */
export function ExperienceSection() {
  const { experience } = aboutConfig;

  return (
    <section id="experience" className="relative py-14 sm:py-18">
      <Container className="space-y-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Professional Experience"
            title="Academic & Teaching Experience"
            description="Verified teaching and mentoring contributions at IIIT Lucknow alongside graduate AI/ML studies."
          />
        </FadeIn>

        <FadeIn delay={0.06}>
          <article className="glass-panel rounded-2xl border border-white/10 p-6 transition-colors hover:border-[#FF7900]/45 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <CollegeLogo
                  logoPath={siteConfig.college.logoPath}
                  institution={siteConfig.college.name}
                  shortName={siteConfig.college.shortName}
                  size="md"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold text-white">
                      {experience.role}
                    </h3>
                    <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      {experience.organization}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#FF7900]" />
                      <span>{experience.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF7900]" />
                      <span>{experience.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300">
                <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                <span>ML • DL • Probability &amp; Statistics</span>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {experience.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7900]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
              {experience.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </FadeIn>
      </Container>
    </section>
  );
}
