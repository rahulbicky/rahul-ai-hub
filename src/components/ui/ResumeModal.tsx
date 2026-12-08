"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { siteConfig } from "@/data/site";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Interactive Resume PDF preview modal with Download, Open in New Tab,
 * and mobile-friendly direct PDF fallback.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel orange-glow-border flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#080c16]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/15 text-[#FF7900]">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {siteConfig.name} — Resume
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    PDF Preview &amp; Download
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <span className="sm:hidden">Open</span>
                </a>
                <a
                  href={siteConfig.resumeUrl}
                  download="Rahul_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Desktop PDF Iframe + Mobile Fallback */}
            <div className="relative flex-1 bg-[#0b101b]">
              <iframe
                src={`${siteConfig.resumeUrl}#view=FitH`}
                title="Rahul Kumar Resume PDF"
                className="hidden h-full w-full sm:block"
              />
              <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center sm:hidden">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF7900]/40 bg-[#FF7900]/15 text-[#FF7900]">
                  <FileText className="h-7 w-7" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-base font-semibold text-white">
                    Rahul Kumar — Resume PDF
                  </p>
                  <p className="text-xs text-slate-400">
                    Open directly in your mobile PDF viewer or download a copy.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 w-full max-w-xs">
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF7900]/50 bg-[#FF7900]/15 px-4 py-2.5 text-sm font-medium text-white"
                  >
                    <ExternalLink className="h-4 w-4 text-[#FF7900]" />
                    <span>Open PDF in New Tab</span>
                  </a>
                  <a
                    href={siteConfig.resumeUrl}
                    download="Rahul_Kumar_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
