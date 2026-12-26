import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, ExternalLink, FileText, FlaskConical } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "Research & Publications | Rahul Kumar | IIITL",
  },
  description:
    "Research interests, Multi-Agent AI Research Assistant methodology, claim verification, verified experimental results, and academic documents by Rahul Kumar at IIIT Lucknow.",
  alternates: {
    canonical: "/profile/research",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/profile/research`,
    title: "Research & Publications | Rahul Kumar | IIITL",
    description:
      "Research in Multi-Agent AI, Retrieval-Augmented Generation, NLP, and claim verification at IIIT Lucknow.",
  },
};

export default function AcademicResearchPage() {
  const flagshipResearch = academicProfileConfig.projects.find(
    (p) => p.id === "multi-ai-research-assistant"
  );
  const publicPublications = academicProfileConfig.publications.filter(
    (pub) => pub.isPublic
  );
  const publicDocuments = academicProfileConfig.academicDocuments.filter(
    (doc) => doc.isPublic
  );

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      {/* Overview & Research Interests */}
      <section className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Academic Home", href: "/profile" },
            { label: "Research", href: "/profile/research" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
          Research &amp; Publications
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)] sm:text-4xl">
          Applied AI Research &amp; Engineering
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--acad-text-body)]">
          My graduate work at IIIT Lucknow focuses on building grounded,
          verifiable AI systems—combining multi-agent orchestration,
          retrieval-augmented generation (RAG), and neuro-symbolic verification
          with scalable full-stack architectures.
        </p>

        <div className="pt-2">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--acad-text)]">
            <FlaskConical className="h-4 w-4 text-[#FF7900]" />
            Research Areas
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {academicProfileConfig.researchInterests.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#FF7900]/35 bg-[var(--acad-pill-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--acad-pill-text)]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Highlighted Research Project: Multi-Agent AI Research Assistant */}
      {flagshipResearch && (
        <section className="rounded-2xl border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#FF7900] px-3 py-0.5 text-[11px] font-bold text-slate-950">
                Highlighted Research Project
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[var(--acad-text)]">
                {flagshipResearch.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#FF7900]">
                {flagshipResearch.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {flagshipResearch.repoUrl && (
                <a
                  href={flagshipResearch.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--acad-border)] bg-[var(--acad-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--acad-text)] hover:border-[#FF7900]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              <Link
                href={`/projects/${flagshipResearch.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172652]"
              >
                <span>Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF7900]" />
              </Link>
              <Link
                href="/lab"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF7900] bg-[var(--acad-pill-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--acad-pill-text)] hover:bg-[#FF7900] hover:text-slate-950"
              >
                <span>AI Research Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5">
              <h3 className="text-sm font-bold text-[var(--acad-text)]">
                Research Problem &amp; Motivation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--acad-text-body)]">
                {flagshipResearch.problemStatement}
              </p>
              {flagshipResearch.businessUseCase && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--acad-muted)]">
                  {flagshipResearch.businessUseCase}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5">
              <h3 className="text-sm font-bold text-[var(--acad-text)]">
                Proposed Methodology &amp; Architecture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--acad-text-body)]">
                {flagshipResearch.proposedSolution}
              </p>
              {flagshipResearch.architectureSummary && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--acad-muted)]">
                  {flagshipResearch.architectureSummary}
                </p>
              )}
            </div>
          </div>

          {flagshipResearch.verifiedResults &&
            flagshipResearch.verifiedResults.length > 0 && (
              <div className="mt-5 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5">
                <h3 className="text-sm font-bold text-[var(--acad-text)]">
                  Verified Experimental Results
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--acad-text-body)]">
                  {flagshipResearch.verifiedResults.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              </div>
            )}

          {flagshipResearch.futureImprovements &&
            flagshipResearch.futureImprovements.length > 0 && (
              <div className="mt-5 rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5">
                <h3 className="text-sm font-bold text-[var(--acad-text)]">
                  Limitations &amp; Future Scope
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--acad-text-body)]">
                  {flagshipResearch.futureImprovements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {flagshipResearch.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--acad-border)] bg-[var(--acad-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--acad-text-body)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Current Research Explorations */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--acad-text)]">
          Current Research &amp; Engineering Explorations
        </h2>
        <div className="mt-1 h-0.5 w-12 bg-[#FF7900]" />

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {academicProfileConfig.researchWork.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <BookOpen className="h-4 w-4 text-[#FF7900]" />
                  <span className="rounded-full bg-[var(--acad-bg-alt)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--acad-muted)]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--acad-text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--acad-text-body)]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--acad-border)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] px-2 py-0.5 text-[11px] font-medium text-[var(--acad-text-body)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                  >
                    <span>Repo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Publications & Public Academic Documents */}
      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6">
          <h2 className="text-lg font-bold text-[var(--acad-text)]">
            Publications
          </h2>
          {publicPublications.length > 0 ? (
            <ul className="mt-4 space-y-4">
              {publicPublications.map((pub) => (
                <li
                  key={pub.id}
                  className="border-b border-[var(--acad-border)] pb-3 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm font-bold text-[var(--acad-text)]">
                    {pub.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--acad-muted)]">
                    {pub.authors} • {pub.venue} ({pub.year}) • {pub.status}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--acad-muted)]">
              No formal journal or conference publications have been published
              yet. Ongoing research implementations are documented in the
              projects above.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-[var(--acad-border)] bg-[var(--acad-surface)] p-6">
          <h2 className="text-lg font-bold text-[var(--acad-text)]">
            Thesis &amp; Academic Documents
          </h2>
          {publicDocuments.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {publicDocuments.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--acad-border)] bg-[var(--acad-bg-alt)] p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#FF7900]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--acad-text)]">
                        {doc.title}
                      </p>
                      <p className="text-xs text-[var(--acad-muted)]">
                        {doc.type}
                      </p>
                    </div>
                  </div>
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-[#0B132B] px-2.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5 text-[#FF7900]" />
                    <span>PDF</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--acad-muted)]">
              No public thesis or academic PDFs have been released yet. Private
              academic documents remain restricted.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
