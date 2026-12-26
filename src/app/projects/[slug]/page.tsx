import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Layout,
  Lightbulb,
  Server,
  Shield,
} from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { allProjects } from "@/data/projects";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      title: `${project.title} — Rahul Kumar Case Study`,
      description: project.description,
      url: `${SITE_URL}/projects/${project.id}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Rahul Kumar Case Study`,
      description: project.description,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080f]/85 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#FF7900]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-3.5 py-2 text-xs font-semibold text-slate-950"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </Container>
      </header>

      <main className="relative z-10 flex-1 py-12 sm:py-16">
        <Container className="space-y-10">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "Projects", href: "/#projects" },
              { label: project.title, href: `/projects/${project.id}` },
            ]}
          />
          {/* Hero Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/15 text-[#FF7900]">
                <PortfolioIcon name={project.icon} className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.badge && (
                    <span className="rounded-full border border-[#FF7900]/45 bg-[#FF7900]/12 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#FF7900]">
                      {project.badge}
                    </span>
                  )}
                  <span className="font-mono text-xs text-slate-400">
                    {project.tagline}
                  </span>
                </div>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {project.title}
                </h1>
              </div>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-slate-300">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Compact System Card Strip */}
            <dl className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <div className="glass-panel rounded-xl border border-white/10 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Domain
                </dt>
                <dd className="mt-1 text-xs font-semibold text-white">
                  {project.category === "ai-agents"
                    ? "Agentic AI & RAG"
                    : project.category === "fullstack-cloud"
                      ? "Full-Stack & Cloud"
                      : "ML & Analytics"}
                </dd>
              </div>
              <div className="glass-panel rounded-xl border border-white/10 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Repository
                </dt>
                <dd className="mt-1 text-xs font-semibold text-white">
                  {project.repoUrl ? "Public on GitHub" : "Private / Local"}
                </dd>
              </div>
              <div className="glass-panel rounded-xl border border-white/10 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Deployment
                </dt>
                <dd className="mt-1 text-xs font-semibold text-white">
                  {project.demoUrl ? "Live Demo Available" : "Case Study & Repo"}
                </dd>
              </div>
              <div className="glass-panel rounded-xl border border-white/10 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Architecture
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#FF7900]">
                  {project.architectureDiagram
                    ? `${project.architectureDiagram.nodes.length} Interactive Nodes`
                    : `${project.keyFeatures.length} Core Modules`}
                </dd>
              </div>
            </dl>
          </div>

          {/* Screenshot Gallery */}
          {project.screenshots.length > 0 && (
            <ScreenshotGallery
              screenshots={project.screenshots}
              projectTitle={project.title}
            />
          )}

          {/* Business Use Case + Problem & Solution */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {project.businessUseCase && (
              <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-12">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                  Real-World Use Case
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.businessUseCase}
                </p>
              </div>
            )}

            <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                Problem Statement
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {project.problemStatement}
              </p>
            </div>

            <div className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                Proposed Solution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          {/* Interactive Architecture Diagram */}
          {project.architectureDiagram && (
            <ArchitectureDiagram spec={project.architectureDiagram} />
          )}

          {/* Implementation Breakdown */}
          {(project.frontendImplementation ||
            project.backendImplementation ||
            project.aiIntegration ||
            project.databaseArchitecture) && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.frontendImplementation && (
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
                    <Layout className="h-4 w-4" />
                    <span>Frontend Implementation</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.frontendImplementation}
                  </p>
                </div>
              )}

              {project.backendImplementation && (
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                    <Server className="h-4 w-4" />
                    <span>Backend Implementation</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.backendImplementation}
                  </p>
                </div>
              )}

              {project.aiIntegration && (
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-400">
                    <Cpu className="h-4 w-4" />
                    <span>AI &amp; LLM Integration</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.aiIntegration}
                  </p>
                </div>
              )}

              {project.databaseArchitecture && (
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-pink-400">
                    <Database className="h-4 w-4" />
                    <span>Database &amp; Storage Architecture</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.databaseArchitecture}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Features + Admin Capabilities */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="glass-panel rounded-2xl border border-white/10 p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.adminCapabilities && project.adminCapabilities.length > 0 && (
              <div className="glass-panel rounded-2xl border border-white/10 p-6">
                <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                  <Shield className="h-4 w-4" />
                  <span>Seller &amp; Admin Portals</span>
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {project.adminCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Challenges & Implemented Solutions */}
          {(project.challenges?.length || project.implementedSolutions?.length) && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.challenges && project.challenges.length > 0 && (
                <div className="glass-panel rounded-2xl border border-white/10 p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-amber-400">
                    Technical Challenges
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {project.challenges.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.implementedSolutions &&
                project.implementedSolutions.length > 0 && (
                  <div className="glass-panel rounded-2xl border border-white/10 p-6">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                      Implemented Solutions
                    </h2>
                    <ul className="mt-3 space-y-2.5">
                      {project.implementedSolutions.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          )}

          {/* Verified Results */}
          {project.verifiedResults && project.verifiedResults.length > 0 && (
            <div className="glass-panel rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.03] p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Verified Results
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.verifiedResults.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Future Improvements (Proposed Work) */}
          {project.futureImprovements &&
            project.futureImprovements.length > 0 && (
              <div className="glass-panel rounded-2xl border border-dashed border-white/15 p-6">
                <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
                  <Lightbulb className="h-4 w-4 text-[#FF7900]" />
                  <span>Future Improvements (Proposed Work)</span>
                </h2>
                <ul className="mt-3 space-y-2">
                  {project.futureImprovements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7900]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
