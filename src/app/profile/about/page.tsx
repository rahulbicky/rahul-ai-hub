import type { Metadata } from "next";
import Image from "next/image";
import { Award, BookOpen, Briefcase, Compass, GraduationCap, Layers } from "lucide-react";
import { AcademicResumeButton } from "@/components/profile/AcademicResumeButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "About & Academic Journey | Rahul Kumar | IIITL",
  },
  description:
    "Academic background, M.Sc. AI & ML at IIIT Lucknow, Teaching Assistant experience, IIT JAM 2025 achievement, and technical skills of Rahul Kumar.",
  alternates: {
    canonical: "/profile/about",
  },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/profile/about`,
    title: "About & Academic Journey | Rahul Kumar | IIITL",
    description:
      "Academic background, M.Sc. AI & ML at IIIT Lucknow, Teaching Assistant experience, and technical skills.",
  },
};

export default function AcademicAboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      {/* Header & Biography */}
      <section className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "About", href: "/profile/about" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          About Me &amp; Academic Journey
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          {academicProfileConfig.about.heading}
        </h1>
        <div className="grid gap-4 pt-2 text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          {academicProfileConfig.about.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--acad-text)]">
            <Compass className="h-4 w-4 text-[#FF7900]" />
            Career Objective
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--acad-text-body)]">
            {academicProfileConfig.careerObjective}
          </p>
        </div>

        <div className="pt-2">
          <AcademicResumeButton variant="hero" />
        </div>
      </section>

      {/* Education & Teaching Timeline */}
      <section className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--acad-text)]">
            <GraduationCap className="h-5 w-5 text-[#FF7900]" />
            Education Timeline
          </h2>
          <div className="mt-1 h-0.5 w-12 bg-[#FF7900]" />

          <ol className="mt-6 space-y-6 border-l-2 border-[#FF7900]/40 pl-6">
            {academicProfileConfig.education.map((edu) => (
              <li key={edu.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#FF7900] bg-[var(--acad-bg)]"
                />
                <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {edu.logoPath && (
                        <Image
                          src={edu.logoPath}
                          alt={`${edu.institution} logo`}
                          width={40}
                          height={40}
                          className="h-10 w-10 shrink-0 object-contain"
                        />
                      )}
                      <div>
                        <h3 className="text-base font-bold text-[var(--acad-text)]">
                          {edu.degree} — {edu.field}
                        </h3>
                        <p className="text-sm font-medium text-[var(--acad-text-body)]">
                          {edu.institution}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--acad-muted)]">
                          {edu.location}
                          {edu.period ? ` • ${edu.period}` : ""}
                          {edu.grade ? ` • ${edu.grade}` : ""}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[var(--acad-pill-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--acad-pill-text)]">
                      {edu.status}
                    </span>
                  </div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--acad-text-body)]">
                    {edu.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Teaching Experience, Achievements & Current Learning */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--acad-text)]">
              <Briefcase className="h-5 w-5 text-[#FF7900]" />
              Teaching Experience
            </h2>
            <div className="mt-1 h-0.5 w-12 bg-[#FF7900]" />

            <article className="mt-6 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs">
              <h3 className="text-base font-bold text-[var(--acad-text)]">
                {academicProfileConfig.about.experience.role}
              </h3>
              <p className="text-sm font-medium text-[var(--acad-text-body)]">
                {academicProfileConfig.about.experience.organization} •{" "}
                {academicProfileConfig.about.experience.period}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--acad-text-body)]">
                {academicProfileConfig.about.experience.highlights.map(
                  (item) => (
                    <li key={item}>{item}</li>
                  )
                )}
              </ul>
            </article>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--acad-text)]">
              <Award className="h-5 w-5 text-[#FF7900]" />
              Achievements &amp; Certifications
            </h2>
            <div className="mt-1 h-0.5 w-12 bg-[#FF7900]" />

            <article className="mt-6 rounded-xl border border-[#FF7900]/40 bg-[var(--acad-pill-bg)] p-5">
              <h3 className="text-base font-bold text-[var(--acad-text)]">
                {academicProfileConfig.about.accomplishment.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--acad-text-body)]">
                {academicProfileConfig.about.accomplishment.detail}
              </p>
            </article>

            {academicProfileConfig.certifications.length > 0 && (
              <div className="mt-3 space-y-2">
                {academicProfileConfig.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-4 text-sm"
                  >
                    <p className="font-bold text-[var(--acad-text)]">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[var(--acad-muted)]">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--acad-text)]">
              <BookOpen className="h-4 w-4 text-[#FF7900]" />
              Current Learning Interests
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--acad-text-body)]">
              {academicProfileConfig.currentLearning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section>
        <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--acad-text)]">
          <Layers className="h-5 w-5 text-[#FF7900]" />
          Technical Skills
        </h2>
        <div className="mt-1 h-0.5 w-12 bg-[#FF7900]" />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {academicProfileConfig.skills.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-4 shadow-xs"
            >
              <h3 className="text-sm font-bold text-[var(--acad-text)]">
                {group.category}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--acad-muted)]">
                {group.usageSummary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-md border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-2 py-0.5 text-xs font-medium text-[var(--acad-text-body)]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
