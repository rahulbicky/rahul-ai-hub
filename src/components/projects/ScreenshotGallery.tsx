"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface ScreenshotItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ScreenshotGalleryProps {
  screenshots: ScreenshotItem[];
  projectTitle: string;
}

/**
 * Responsive project screenshot gallery with thumbnails, keyboard navigation,
 * and full-screen lightbox preview.
 */
export function ScreenshotGallery({
  screenshots,
  projectTitle,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = screenshots.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      else if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, goPrev, goNext]);

  if (total === 0) return null;

  const current = screenshots[activeIndex] ?? screenshots[0];

  return (
    <>
      <div className="glass-panel space-y-4 rounded-2xl border border-white/10 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Application Screenshots
          </h3>
          <div className="flex items-center gap-2">
            {total > 1 && (
              <span className="font-mono text-xs text-slate-400">
                {activeIndex + 1} / {total}
              </span>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen screenshot preview"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <Expand className="h-3.5 w-3.5" />
              <span>Full Screen</span>
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080c16]">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 960px"
            className="cursor-zoom-in object-cover object-top"
            onClick={() => setLightboxOpen(true)}
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {current.caption && (
          <p className="text-center text-xs text-slate-400">{current.caption}</p>
        )}

        {/* Thumbnail Strip */}
        {total > 1 && (
          <div className="flex flex-wrap justify-center gap-2.5">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View screenshot ${idx + 1}: ${shot.alt}`}
                className={`relative h-14 w-24 overflow-hidden rounded-lg border transition-all ${
                  idx === activeIndex
                    ? "border-[#FF7900] ring-1 ring-[#FF7900]"
                    : "border-white/10 opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  loading="lazy"
                  sizes="96px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot viewer`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-6xl flex-col gap-3"
            >
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>
                  {projectTitle} — {current.caption ?? current.alt}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full-screen preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white hover:border-[#FF7900]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#06080f]">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-[#FF7900] hover:text-[#FF7900]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-[#FF7900] hover:text-[#FF7900]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
