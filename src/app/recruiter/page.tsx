import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  Mail,
  Network,
  Sparkles,
} from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { PlatformHeader } from "@/components/layout/PlatformHeader";
import { RecruiterResumeActions } from "@/components/recruiter/RecruiterResumeActions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CollegeLogo } from "@/components/ui/CollegeLogo";
import { Container } from "@/components/ui/Container";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { aboutConfig } from "@/data/about";
import { educationItems } from "@/data/education";
import { allProjects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Recruiter Hub — AI/ML & Full-Stack Overview",
  description:
    "Recruiter-focused overview of Rahul Kumar (M.Sc. AI & ML, IIIT Lucknow): verified technical skills, flagship AI projects, Teaching Assistant experience, résumé, and AI Resume Matcher.",
  alternates: { canonical: "/recruiter" },
  openGraph: {
    title: "Recruiter Hub — Rahul Kumar",
    description:
      "Evaluate Rahul Kumar's AI/ML engineering projects, technical skills, education, and try the AI Resume Matcher.",
    url: `${SITE_URL}/recruiter`,
    type: "website",
  },
};

export default function RecruiterHubPage() {
  const featured = allProjects.slice(0, 3);

  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <PlatformHeader />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container className="space-y-12">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "Recruiter Hub", href: "/recruiter" },
            ]}
          />

          {/* Recruiter Summary Hero */}
          <section className="glass-panel rounded-3xl border border-[#FF7900]/30 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-1 text-xs font-semibold text-[#FF7900]">
                  <Briefcase className="h-3.5 w-3.5" />
                  Recruiter Hub
                </span>

                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {siteConfig.name} —{" "}
                  <span className="text-[#FF7900]">
                    AI/ML Engineer &amp; Full-Stack Developer
                  </span>
                </h1>

                <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {aboutConfig.paragraphs[0]} This Recruiter Hub brings together
                  verified project evidence, production full-stack architecture,
                  Agentic AI and RAG systems, API security, and an AI Resume
                  Matcher to help hiring teams evaluate role fit quickly.
                </p>

                {/* Verified Availability Note */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-slate-300">
                  <strong className="text-white">Availability &amp; Status:</strong>{" "}
                  Currently pursuing M.Sc. in Artificial Intelligence and Machine
                  Learning at {siteConfig.college.name} ({siteConfig.college.period}
                  ). No specific start dates or work-mode restrictions are
                  pre-declared here—please contact directly via email or LinkedIn
                  to discuss roles or research collaborations.
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/recruiter/match"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_8px_24px_rgba(255,121,0,0.28)] transition-opacity hover:opacity-90"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Launch AI Resume Matcher</span>
                  </Link>
                  <RecruiterResumeActions />
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0B0F19]/85 p-5 lg:col-span-4">
                <div className="flex items-center gap-3.5 border-b border-white/10 pb-3.5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#FF7900]/70 bg-[#06080f]">
                    <Image
                      src={siteConfig.profileImage}
                      alt={siteConfig.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {siteConfig.name}
                    </p>
                    <p className="text-[11px] text-[#FF7900]">
                      M.Sc. AI &amp; ML • Teaching Assistant
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CollegeLogo
                    logoPath={siteConfig.college.logoPath}
                    institution={siteConfig.college.name}
                    shortName={siteConfig.college.shortName}
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {siteConfig.college.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {siteConfig.college.degree} ({siteConfig.college.period})
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
                  <a
                    href={`mailto:${siteConfig.socials.email}`}
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#FF7900]"
                  >
                    <Mail className="h-4 w-4 text-[#FF7900]" />
                    <span className="truncate">{siteConfig.socials.email}</span>
                  </a>
                  <a
                    href={siteConfig.socials.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#FF7900]"
                  >
                    <GitHubIcon className="h-4 w-4 text-[#FF7900]" />
                    <span>github.com/rahulbicky</span>
                  </a>
                  <a
                    href={siteConfig.socials.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#FF7900]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#FF7900]" />
                    <span>LinkedIn Profile</span>
                  </a>
                  <a
                    href={siteConfig.socials.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#FF7900]"
                  >
                    <LeetCodeIcon className="h-4 w-4 text-[#FF7900]" />
                    <span>LeetCode Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Education, Teaching Experience & Achievement */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                <GraduationCap className="h-5 w-5 text-[#FF7900]" />
                Education &amp; Qualifications
              </h2>
              <div className="space-y-3">
                {educationItems.map((edu) => (
                  <div
                    key={edu.id}
                    className="glass-panel rounded-2xl border border-white/10 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {edu.degree} — {edu.field}
                        </h3>
                        <p className="text-xs text-slate-300">
                          {edu.institution}
                          {edu.period ? ` • ${edu.period}` : ""}
                          {edu.grade ? ` • ${edu.grade}` : ""}
                        </p>
                      </div>
                      <span className="rounded-full border border-[#FF7900]/35 bg-[#FF7900]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FF7900]">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-[#FF7900]/30 bg-[#FF7900]/10 p-4">
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                    <div>
                      <p className="text-xs font-bold text-white">
                        {aboutConfig.accomplishment.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-200">
                        {aboutConfig.accomplishment.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                <FlaskConical className="h-5 w-5 text-[#FF7900]" />
                Teaching &amp; Research Experience
              </h2>
              <div className="glass-panel space-y-4 rounded-2xl border border-white/10 p-5">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {aboutConfig.experience.role} —{" "}
                    {aboutConfig.experience.organization}
                  </h3>
                  <p className="text-xs text-[#FF7900]">
                    {aboutConfig.experience.period} •{" "}
                    {aboutConfig.experience.location}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {aboutConfig.experience.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <p className="text-xs font-semibold text-white">
                    Active Research Domains
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {researchItems.map((r) => (
                      <li key={r.id}>
                        <strong className="text-slate-100">{r.title}</strong>{" "}
                        <span className="text-slate-400">({r.status})</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <Link
                      href="/lab"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                    >
                      <span>Open AI Research Lab</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/explore"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-[#FF7900]"
                    >
                      <Network className="h-3.5 w-3.5 text-[#FF7900]" />
                      <span>Explore Knowledge Graph</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Projects with Technical Evidence */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-white">
                Featured Engineering &amp; AI Projects
              </h2>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
              >
                <span>View all {allProjects.length} projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((project) => (
                <article
                  key={project.id}
                  className="glass-panel flex flex-col justify-between rounded-2xl border border-white/10 p-5"
                >
                  <div className="space-y-3">
                    {project.badge && (
                      <span className="inline-block rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#FF7900]">
                        {project.badge}
                      </span>
                    )}
                    <h3 className="text-base font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    {project.verifiedResults &&
                      project.verifiedResults.length > 0 && (
                        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-[11px] text-slate-300">
                          <p className="font-semibold text-[#FF7900]">
                            Verified Evidence:
                          </p>
                          <p className="mt-1">{project.verifiedResults[0]}</p>
                        </div>
                      )}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FF7900] px-3 py-1.5 text-xs font-semibold text-slate-950"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#FF7900]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Technical Skills Matrix */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">
              Categorized Technical Skills
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="glass-panel rounded-2xl border border-white/10 p-4"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF7900]">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {group.usageSummary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-200"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
