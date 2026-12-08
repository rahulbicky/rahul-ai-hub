"use client";

import { Download, Eye, FileText } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

/**
 * Resume section supporting view and download when a real PDF path is configured.
 */
export function ResumeSection() {
  if (!siteConfig.resumeUrl) {
    return null;
  }

  const hasResume = Boolean(siteConfig.resumeUrl);

  return (
    <section id="resume" className="relative py-14 sm:py-16">
      <Container className="space-y-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Resume"
            title="Curriculum Vitae"
            description="View or download a PDF copy of my resume once linked in the portfolio configuration."
          />
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="glass-panel orange-glow-border flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/15 text-[#FF7900]">
                <FileText className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-white">
                  {siteConfig.name} — {siteConfig.title}
                </h3>
                {hasResume ? (
                  <p className="text-sm text-gray-300">
                    Resume PDF is ready to preview in your browser or download
                    directly.
                  </p>
                ) : (
                  <p className="text-sm text-gray-400">
                    No resume PDF is currently attached. Place your PDF in{" "}
                    <code className="font-mono text-[#FF7900]">
                      public/resume/
                    </code>{" "}
                    and set{" "}
                    <code className="font-mono text-[#FF7900]">resumeUrl</code>{" "}
                    in{" "}
                    <code className="font-mono text-[#FF7900]">
                      src/data/site.ts
                    </code>{" "}
                    to enable viewing and downloading.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {siteConfig.resumeUrl ? (
                <>
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-4 py-2.5 text-sm font-medium text-white transition-all hover:border-[#FF7900] hover:bg-[#FF7900]/20"
                  >
                    <Eye className="h-4 w-4 text-[#FF7900]" />
                    <span>View Resume</span>
                  </a>
                  <a
                    href={siteConfig.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-semibold text-[#080808] shadow-[0_0_24px_rgba(255,121,0,0.35)] transition-all hover:bg-[#ff8c24]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-gray-500"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Resume</span>
                  </button>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[#FF7900]/25 bg-[#FF7900]/10 px-5 py-2.5 text-sm font-medium text-[#FF7900]/60"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
