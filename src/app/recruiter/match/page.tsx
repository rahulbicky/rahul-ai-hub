import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { PlatformHeader } from "@/components/layout/PlatformHeader";
import { ResumeMatcherClient } from "@/components/recruiter/ResumeMatcherClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "AI Resume Matcher — Role Fit Explorer",
  description:
    "Paste a job description to compare verified AI/ML and Full-Stack skills, projects, and qualifications of Rahul Kumar with supporting case studies.",
  alternates: { canonical: "/recruiter/match" },
  openGraph: {
    title: "AI Resume Matcher — Rahul Kumar",
    description:
      "Evidence-based AI job description matcher grounded in Rahul Kumar's verified portfolio.",
    url: `${SITE_URL}/recruiter/match`,
    type: "website",
  },
};

export default function ResumeMatcherPage() {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <PlatformHeader />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container className="space-y-8">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "Recruiter Hub", href: "/recruiter" },
              { label: "AI Resume Matcher", href: "/recruiter/match" },
            ]}
          />

          <header className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-1 text-xs font-semibold text-[#FF7900]">
                <Sparkles className="h-3.5 w-3.5" />
                Groq-Powered Evidence Matcher
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                AI Resume Matcher
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Paste a job description to inspect matching verified skills,
                relevant project case studies, qualifications, and unverified
                requirements.
              </p>
            </div>

            <Link
              href="/recruiter"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#FF7900] hover:text-[#FF7900]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Recruiter Hub</span>
            </Link>
          </header>

          <ResumeMatcherClient />
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
