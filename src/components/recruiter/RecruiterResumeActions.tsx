"use client";

import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { siteConfig } from "@/data/site";

/**
 * Interactive Resume preview and PDF download buttons for Recruiter Hub.
 */
export function RecruiterResumeActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#FF7900]/50 bg-[#FF7900]/12 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20"
        >
          <Eye className="h-4 w-4 text-[#FF7900]" />
          <span>Preview Resume</span>
        </button>
        <a
          href={siteConfig.resumeUrl}
          download="Rahul_Kumar_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
        >
          <Download className="h-4 w-4" />
          <span>Download PDF</span>
        </a>
      </div>
      <ResumeModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
