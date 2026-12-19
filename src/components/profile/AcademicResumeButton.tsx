"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { academicProfileConfig } from "@/data/academic-profile";

interface AcademicResumeButtonProps {
  variant?: "hero" | "section";
}

/**
 * Client action bar for previewing (via ResumeModal) or downloading Rahul's résumé PDF.
 */
export function AcademicResumeButton({
  variant = "hero",
}: AcademicResumeButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className={
            variant === "hero"
              ? "inline-flex items-center gap-2 rounded-lg bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
              : "inline-flex items-center gap-2 rounded-lg bg-[#FF7900] px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-[#e56d00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B]"
          }
        >
          <FileText className="h-4 w-4 text-[#FF7900] aria-hidden" />
          <span className={variant === "section" ? "text-slate-950" : undefined}>
            Preview Resume
          </span>
        </button>

        <a
          href={academicProfileConfig.resumeUrl}
          download="Rahul_Kumar_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#FF7900] hover:text-[#0B132B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <Download className="h-3.5 w-3.5 text-[#FF7900]" />
          <span>Download PDF</span>
        </a>
      </div>

      <ResumeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
