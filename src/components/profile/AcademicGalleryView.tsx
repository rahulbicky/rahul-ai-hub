"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import type { GalleryCategory, GalleryPhotoItem } from "@/data/academic-profile";

const GALLERY_CATEGORIES: Array<"All" | GalleryCategory> = [
  "All",
  "College Events",
  "Seminars",
  "Workshops",
  "Conferences",
  "Hackathons",
  "Achievements",
  "Campus Memories",
];

interface AcademicGalleryViewProps {
  items: GalleryPhotoItem[];
}

/**
 * Responsive photo gallery with category filters, lazy-loaded Next/Image cards,
 * and an accessible full-screen lightbox viewer.
 */
export function AcademicGalleryView({ items }: AcademicGalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [activePhoto, setActivePhoto] = useState<GalleryPhotoItem | null>(null);

  const approvedItems = useMemo(
    () => items.filter((item) => item.approved),
    [items]
  );

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return approvedItems;
    return approvedItems.filter((item) => item.category === selectedCategory);
  }, [approvedItems, selectedCategory]);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhoto]);

  if (approvedItems.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--acad-pill-bg)] text-[#FF7900]">
          <ImageIcon className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[var(--acad-text)]">
          No Gallery Photos Added Yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--acad-muted)]">
          Approved photographs from college events, seminars, workshops, and
          campus memories will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter gallery by category"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#0B132B] text-[#FF7900]"
                  : "border border-[var(--acad-border)] bg-[var(--acad-surface)] text-[var(--acad-text-body)] hover:border-[#FF7900]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-8 text-center text-sm text-[var(--acad-muted)]">
          No photographs available in the &ldquo;{selectedCategory}&rdquo;
          category yet.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] shadow-xs"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(item)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
              <figcaption className="p-4">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-full bg-[var(--acad-pill-bg)] px-2.5 py-0.5 font-semibold text-[var(--acad-pill-text)]">
                    {item.category}
                  </span>
                  <span className="text-[var(--acad-muted)]">{item.date}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[var(--acad-text)]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[var(--acad-text-body)]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B132B] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close image viewer"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#FF7900] hover:text-slate-950"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="p-4">
              <p className="text-sm font-bold">{activePhoto.title}</p>
              <p className="mt-0.5 text-xs text-slate-300">
                {activePhoto.caption} • {activePhoto.date}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
