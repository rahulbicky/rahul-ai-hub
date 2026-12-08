"use client";

import { useState } from "react";
import { Award, BookOpen, Download, Eye } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutConfig } from "@/data/about";
import { siteConfig } from "@/data/site";

/**
 * Professional About Me section highlighting IIIT Lucknow M.Sc. AI & ML,
 * Teaching Assistant experience, full-stack/AI capabilities, and resume access.
 */
export function AboutSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <section id="about" className="relative py-14 sm:py-18">
        <Container className="space-y-10">
          <FadeIn>
            <SectionHeading
              eyebrow={aboutConfig.eyebrow}
              title={aboutConfig.heading}
            />
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Introduction & Resume Action */}
            <FadeIn className="lg:col-span-7" delay={0.05}>
              <div className="glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 sm:p-7">
                <div className="space-y-4">
                  {aboutConfig.paragraphs.map((text, index) => (
                    <p
                      key={index}
                      className="text-sm leading-relaxed text-slate-300 sm:text-base"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/12 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20 sm:text-sm"
                  >
                    <Eye className="h-4 w-4 text-[#FF7900]" />
                    <span>Preview Resume</span>
                  </button>
                  <a
                    href={siteConfig.resumeUrl}
                    download="Rahul_Kumar_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 sm:text-sm"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Verified Academic Experience & Accomplishment */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <FadeIn delay={0.08}>
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                          Experience
                        </p>
                        <h3 className="text-base font-semibold text-white">
                          {aboutConfig.experience.role}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {aboutConfig.experience.organization} •{" "}
                          {aboutConfig.experience.location}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      {aboutConfig.experience.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {aboutConfig.experience.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.12}>
                <div className="glass-panel flex items-center gap-4 rounded-2xl border border-white/10 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF7900]">
                      Accomplishment
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {aboutConfig.accomplishment.title}
                    </p>
                    <p className="text-xs text-slate-300">
                      {aboutConfig.accomplishment.detail}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
