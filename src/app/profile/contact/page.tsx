import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { AcademicCodingProfiles } from "@/components/profile/AcademicCodingProfiles";
import { AcademicResumeButton } from "@/components/profile/AcademicResumeButton";
import { AcademicSiteSearch } from "@/components/profile/AcademicSiteSearch";
import { SocialIconRow } from "@/components/profile/SocialIconRow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "Contact & Coding Profiles | Rahul Kumar | IIITL",
  },
  description:
    "Contact Rahul Kumar at IIIT Lucknow, preview or download résumé, explore GitHub and LeetCode coding profiles, and search the academic website.",
  alternates: {
    canonical: "/profile/contact",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/profile/contact`,
    title: "Contact & Coding Profiles | Rahul Kumar | IIITL",
    description:
      "Email, GitHub, LinkedIn, LeetCode, résumé access, and academic website search.",
  },
};

export default function AcademicContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "Contact", href: "/profile/contact" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          Connect &amp; Resources
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          Contact, Résumé &amp; Profiles
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          Reach out for academic collaborations, AI/ML research discussions, or
          software engineering inquiries.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6 shadow-xs">
          <h2 className="text-base font-bold text-[var(--acad-text)]">
            Direct Contact &amp; Social Profiles
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            <a
              href={`mailto:${academicProfileConfig.socials.email}`}
              className="flex items-center gap-3 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-4 py-3 font-medium text-[var(--acad-text)] transition-colors hover:border-[#FF7900]"
            >
              <Mail className="h-4 w-4 text-[#FF7900]" />
              <span>{academicProfileConfig.socials.email}</span>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-4 py-3 text-xs text-[var(--acad-text-body)]">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF7900]" />
              <span>
                {academicProfileConfig.institution} •{" "}
                {academicProfileConfig.location}
              </span>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2.5 text-xs font-semibold text-[var(--acad-muted)]">
              Verified Profiles
            </p>
            <SocialIconRow />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6 shadow-xs">
            <h2 className="text-base font-bold text-[var(--acad-text)]">
              Curriculum Vitae / Résumé
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--acad-muted)]">
              Preview the official PDF résumé inline or download a copy.
            </p>
            <div className="mt-4">
              <AcademicResumeButton variant="section" />
            </div>
          </div>

          <AcademicSiteSearch />
        </div>
      </div>

      <section>
        <h2 className="text-xl font-bold tracking-tight text-[var(--acad-text)]">
          Coding Profiles
        </h2>
        <div className="mt-1 h-0.5 w-10 bg-[#FF7900]" />
        <div className="mt-5">
          <Suspense
            fallback={
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-44 animate-pulse rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)]" />
                <div className="h-44 animate-pulse rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)]" />
              </div>
            }
          >
            <AcademicCodingProfiles />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
