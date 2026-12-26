import type { Metadata } from "next";
import { AcademicBlogsView } from "@/components/profile/AcademicBlogsView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "Blogs & Learning Resources | Rahul Kumar | IIITL",
  },
  description:
    "Technical articles, AI/ML concepts, research insights, and engineering notes by Rahul Kumar at IIIT Lucknow.",
  alternates: {
    canonical: "/profile/blogs",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/profile/blogs`,
    title: "Blogs & Learning Resources | Rahul Kumar | IIITL",
    description:
      "Technical writing on AI, Machine Learning, Multi-Agent systems, and full-stack software engineering.",
  },
};

export default function AcademicBlogsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "Blogs", href: "/profile/blogs" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          Writing &amp; Resources
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          Blogs &amp; Learning Resources
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          Technical articles, AI/ML concepts, research notes, and software
          engineering lessons.
        </p>
      </header>

      <AcademicBlogsView posts={academicProfileConfig.blogPosts} />
    </div>
  );
}
