"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutConfig } from "@/data/about";

/**
 * About Me section highlighting AI/ML, NLP, Deep Learning, and Cloud interests
 * alongside an organized personal information layout.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative py-14 sm:py-16">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow={aboutConfig.eyebrow}
            title={aboutConfig.heading}
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative & Personal Details */}
          <FadeIn className="lg:col-span-5" delay={0.05}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 sm:p-7">
              <div className="space-y-4">
                {aboutConfig.paragraphs.map((text, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-gray-300 sm:text-base"
                  >
                    {text}
                  </p>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#FF7900]">
                  Profile Overview
                </p>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {aboutConfig.personalDetails.map((detail) => {
                    const isEmail = detail.label.toLowerCase() === "email";
                    const isInstitution =
                      detail.label.toLowerCase() === "institution";
                    return (
                      <div
                        key={detail.label}
                        className={`rounded-xl border px-3.5 py-2.5 ${
                          isInstitution
                            ? "border-[#FF7900]/35 bg-[#FF7900]/[0.06]"
                            : "border-white/8 bg-white/[0.02]"
                        }`}
                      >
                        <dt className="font-mono text-[11px] text-gray-400">
                          {detail.label}
                        </dt>
                        <dd className="mt-0.5 truncate text-xs font-medium text-white sm:text-sm">
                          {isEmail ? (
                            <a
                              href={`mailto:${detail.value}`}
                              className="transition-colors hover:text-[#FF7900]"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            <span
                              className={isInstitution ? "text-[#FF7900]" : ""}
                            >
                              {detail.value}
                            </span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </FadeIn>

          {/* Core Focus Areas */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {aboutConfig.focusAreas.map((area, index) => (
              <FadeIn key={area.title} delay={0.08 + index * 0.05} className="h-full">
                <div className="glass-panel group flex h-full flex-col justify-between rounded-2xl border border-white/10 p-5 transition-all duration-300 hover:border-[#FF7900]/50 hover:shadow-[0_0_26px_rgba(255,121,0,0.12)]">
                  <div className="space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900] transition-colors group-hover:bg-[#FF7900]/20">
                      <PortfolioIcon name={area.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-[#FF7900]">
                      {area.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                      {area.description}
                    </p>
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
