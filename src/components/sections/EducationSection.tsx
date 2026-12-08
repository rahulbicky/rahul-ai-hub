"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { CollegeLogo } from "@/components/ui/CollegeLogo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { educationItems } from "@/data/education";

/**
 * Academic timeline featuring M.Sc. in AI & ML at IIIT Lucknow
 * and B.Sc. in Mathematics.
 */
export function EducationSection() {
  return (
    <section id="education" className="relative py-14 sm:py-18">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Education"
            title="Academic Timeline"
            description="Graduate specialization in Artificial Intelligence and Machine Learning at IIIT Lucknow, built on a strong foundation in Mathematics."
          />
        </FadeIn>

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#FF7900] via-[#FF7900]/35 to-transparent sm:left-3.5"
          />

          <div className="space-y-6">
            {educationItems.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.08}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[#FF7900] bg-[#06080f] sm:-left-7"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FF7900]" />
                  </span>

                  <div className="glass-panel rounded-2xl border border-white/10 p-6 transition-colors duration-300 hover:border-[#FF7900]/45">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <CollegeLogo
                          logoPath={item.logoPath}
                          institution={item.institution}
                          shortName={item.shortName}
                          size="sm"
                        />
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                            {item.degree}
                          </p>
                          <h3 className="mt-0.5 text-lg font-semibold text-white sm:text-xl">
                            {item.field}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                            <span>{item.institution}</span>
                            {item.shortName && (
                              <span className="rounded-md border border-[#FF7900]/35 bg-[#FF7900]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#FF7900]">
                                {item.shortName}
                              </span>
                            )}
                            {item.location && (
                              <span className="text-xs text-slate-400">
                                • {item.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#FF7900]/30 bg-[#FF7900]/10 px-3 py-1 font-mono text-xs text-[#FF7900]">
                          {item.status}
                        </span>
                        {item.period && (
                          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300">
                            {item.period}
                          </span>
                        )}
                        {item.grade && (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                            {item.grade}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs text-slate-300 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7900]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
