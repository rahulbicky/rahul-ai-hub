import type { Metadata } from "next";
import { AcademicGalleryView } from "@/components/profile/AcademicGalleryView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "Photo Gallery | Rahul Kumar | IIITL",
  },
  description:
    "Personal photo gallery featuring IIIT Lucknow campus memories, seminars, workshops, and academic milestones of Rahul Kumar.",
  alternates: {
    canonical: "/profile/gallery",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/profile/gallery`,
    title: "Photo Gallery | Rahul Kumar | IIITL",
    description:
      "Campus memories, events, workshops, and academic milestones at IIIT Lucknow.",
  },
};

export default function AcademicGalleryPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "Gallery", href: "/profile/gallery" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          Campus &amp; Milestones
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          Photo Gallery
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          Verified photographs from IIIT Lucknow, academic events, seminars, and
          engineering milestones.
        </p>
      </header>

      <AcademicGalleryView items={academicProfileConfig.galleryItems} />
    </div>
  );
}
