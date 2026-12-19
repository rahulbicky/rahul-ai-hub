import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialIconRow } from "@/components/profile/SocialIconRow";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: academicProfileConfig.seo.homeTitle,
  },
  description: academicProfileConfig.seo.description,
  keywords: academicProfileConfig.seo.keywords,
  alternates: {
    canonical: "/profile",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: `${SITE_URL}/profile`,
    siteName: "Rahul Kumar | IIIT Lucknow (IIITL)",
    title: academicProfileConfig.seo.homeTitle,
    description: academicProfileConfig.seo.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Rahul Kumar — IIIT Lucknow (IIITL)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: academicProfileConfig.seo.homeTitle,
    description: academicProfileConfig.seo.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const exploreSections = [
  {
    title: "About & Education",
    description: "Academic journey, M.Sc. AI & ML at IIITL, Teaching Assistantship, and skills.",
    href: "/profile/about",
  },
  {
    title: "Research & Publications",
    description: "Research interests, Multi-Agent AI Research Assistant, and academic resources.",
    href: "/profile/research",
  },
  {
    title: "Projects & Applications",
    description: "Full-stack AI systems, search & filters, and live deployed applications.",
    href: "/profile/projects",
  },
  {
    title: "Blogs & Notes",
    description: "Technical writing, AI/ML concepts, and engineering learning resources.",
    href: "/profile/blogs",
  },
  {
    title: "Photo Gallery",
    description: "Campus memories, academic events, seminars, and workshops.",
    href: "/profile/gallery",
  },
  {
    title: "Contact & Search",
    description: "Direct email, social profiles, résumé access, and site search.",
    href: "/profile/contact",
  },
];

export default function AcademicHomePage() {
  const profileUrl = `${SITE_URL}/profile`;

  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: profileUrl,
    mainEntity: {
      "@type": "Person",
      name: academicProfileConfig.name,
      url: profileUrl,
      image: `${SITE_URL}${academicProfileConfig.profileImage}`,
      jobTitle: academicProfileConfig.position,
      email: `mailto:${academicProfileConfig.socials.email}`,
      description: academicProfileConfig.seo.description,
      knowsAbout: academicProfileConfig.researchInterests,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: academicProfileConfig.institution,
        alternateName: ["IIIT Lucknow", "IIITL"],
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sido Kanhu Murmu University, Dumka",
      },
      sameAs: [
        academicProfileConfig.socials.githubUrl,
        academicProfileConfig.socials.linkedinUrl,
        academicProfileConfig.socials.leetcodeUrl,
      ],
    },
  };

  const updates = academicProfileConfig.latestUpdates.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      {/* Minimal, Spacious First Viewport */}
      <section className="border-b border-[var(--acad-border)] bg-[var(--acad-bg)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Profile Photograph */}
            <div className="flex justify-center lg:col-span-3 lg:justify-start">
              <div className="relative w-52 sm:w-60 lg:w-full">
                <div className="overflow-hidden rounded-2xl border-2 border-[#FF7900]/75 bg-[#0B132B] shadow-md">
                  <Image
                    src={academicProfileConfig.profileImage}
                    alt={academicProfileConfig.profileImageAlt}
                    width={360}
                    height={430}
                    priority
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* CENTER: Essential Academic Identity + Compact Social Icons */}
            <div className="space-y-4 text-center lg:col-span-5 lg:text-left">
              <div className="space-y-1.5">
                <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
                  {academicProfileConfig.name}
                </h1>
                <p className="text-base font-semibold text-[#FF7900]">
                  {academicProfileConfig.degreeShort}
                </p>
                <p className="text-sm font-medium text-[var(--acad-text)]">
                  {academicProfileConfig.institutionShort}
                </p>
                <p className="text-sm text-[var(--acad-muted)]">
                  {academicProfileConfig.position}
                </p>
              </div>

              <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[var(--acad-text-body)] lg:mx-0">
                {academicProfileConfig.shortIntro}
              </p>

              <div className="pt-2">
                <SocialIconRow className="justify-center lg:justify-start" />
              </div>
            </div>

            {/* RIGHT: IIIT Lucknow Campus Photograph (Diagonal with subtle orange border) */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 hidden rounded-2xl bg-[#FF7900]/75 lg:block"
                  style={{
                    clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
                  }}
                />
                <div
                  className="relative overflow-hidden rounded-2xl border-2 border-[#FF7900]/75 bg-[#0B132B] shadow-md lg:border-0"
                  style={{
                    clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
                  }}
                >
                  <Image
                    src={academicProfileConfig.campusImage}
                    alt={academicProfileConfig.campusImageAlt}
                    width={520}
                    height={360}
                    priority
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates (Shown only when verified updates exist, max 3) */}
      {updates.length > 0 && (
        <section className="border-b border-[var(--acad-border)] bg-[var(--acad-bg-alt)] py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[var(--acad-text)]">
                  Latest Updates
                </h2>
                <div className="mt-1 h-0.5 w-10 bg-[#FF7900]" />
              </div>
              <Link
                href="/profile/about"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {updates.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded-full bg-[var(--acad-pill-bg)] px-2.5 py-0.5 font-semibold text-[var(--acad-pill-text)]">
                        {item.category}
                      </span>
                      <span className="text-[var(--acad-muted)]">{item.date}</span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[var(--acad-text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--acad-text-body)]">
                      {item.description}
                    </p>
                  </div>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                    >
                      <span>Read more</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clean Directory of Academic Sections */}
      <section className="bg-[var(--acad-bg)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl font-bold tracking-tight text-[var(--acad-text)]">
            Explore Academic Profile
          </h2>
          <div className="mt-1 h-0.5 w-10 bg-[#FF7900]" />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exploreSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="group rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs transition-all hover:border-[#FF7900]/70 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--acad-text)] group-hover:text-[#FF7900]">
                    {section.title}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[var(--acad-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF7900]" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--acad-text-body)]">
                  {section.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
