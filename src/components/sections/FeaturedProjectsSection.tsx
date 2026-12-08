"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FileText, Layers } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { featuredProjects } from "@/data/projects";

/**
 * Prominent Featured Projects section giving ManasBot and Multi-Agent AI Research
 * Assistant flagship visual priority, followed by FutureBox, each linking to its
 * dedicated shareable case study page.
 */
export function FeaturedProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  const flagship = featuredProjects.filter((p) => p.isFlagship);
  const secondaryFeatured = featuredProjects.filter((p) => !p.isFlagship);

  return (
    <section id="projects" className="relative py-14 sm:py-20">
      <Container className="space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Featured Work"
              title="Flagship AI & Full-Stack Projects"
              description="Production-oriented multi-agent systems, multi-tenant RAG platforms, and cloud-hosted applications."
            />
          </FadeIn>
          <a
            href="#all-projects"
            className="inline-flex items-center gap-1.5 self-start font-mono text-xs text-[#FF7900] transition-opacity hover:opacity-80 sm:self-auto"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Primary Flagship Cards: ManasBot & Multi-Agent AI Research Assistant */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {flagship.map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 0.08} className="h-full">
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="glass-panel group flex h-full flex-col justify-between rounded-2xl border border-[#FF7900]/30 p-6 transition-all duration-300 hover:border-[#FF7900]/65 hover:shadow-[0_14px_40px_rgba(255,121,0,0.14)]"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/15 text-[#FF7900]">
                        <PortfolioIcon name={project.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#FF7900]/40 bg-[#FF7900]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF7900]">
                          {project.badge}
                        </span>
                        <h3 className="mt-1 text-xl font-bold text-white transition-colors group-hover:text-[#FF7900] sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {project.screenshots[0] && (
                    <Link
                      href={`/projects/${project.id}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b]"
                    >
                      <Image
                        src={project.screenshots[0].src}
                        alt={project.screenshots[0].alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}

                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF7900]">
                        Problem
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                        Solution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {project.proposedSolution}
                      </p>
                    </div>
                  </div>

                  {project.architectureSummary && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 text-xs text-slate-300">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{project.architectureSummary}</span>
                    </div>
                  )}

                  <ul className="space-y-1.5">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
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
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-3.5 py-2 text-xs font-medium text-[#FF7900]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.id}`}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Read Case Study</span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>

        {/* Featured Project 3: FutureBox */}
        {secondaryFeatured.map((project, idx) => (
          <FadeIn key={project.id} delay={0.14 + idx * 0.06}>
            <article className="glass-panel group rounded-2xl border border-white/12 p-6 transition-all duration-300 hover:border-cyan-400/45">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {project.screenshots[0] && (
                  <Link
                    href={`/projects/${project.id}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b] lg:col-span-5"
                  >
                    <Image
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                )}

                <div
                  className={`space-y-4 ${
                    project.screenshots[0] ? "lg:col-span-7" : "lg:col-span-12"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
                      <PortfolioIcon name={project.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      {project.badge && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                          {project.badge}
                        </span>
                      )}
                      <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400">
                        {project.title} — {project.tagline}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.keyFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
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
                          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-3.5 py-2 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.id}`}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/20"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Read Case Study</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </Container>
    </section>
  );
}
