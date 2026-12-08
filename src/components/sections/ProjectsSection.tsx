"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye, X } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { featuredProjects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectActionButtonsProps {
  project: ProjectItem;
  compact?: boolean;
}

function ProjectActionButtons({ project, compact = false }: ProjectActionButtonsProps) {
  if (!project.repoUrl && !project.demoUrl) {
    return null;
  }

  const baseBtn = compact
    ? "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all"
    : "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-white/12 bg-white/[0.03] text-gray-200 hover:border-[#FF7900]/60 hover:text-[#FF7900]`}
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
          className={`${baseBtn} border-[#FF7900]/45 bg-[#FF7900]/10 text-[#FF7900] hover:border-[#FF7900] hover:bg-[#FF7900]/20`}
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.screenshot) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d]">
        <Image
          src={project.screenshot}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#141418] via-[#0c0c0f] to-[#080808] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FF7900]/15 blur-2xl"
      />
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF7900]/80" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <span className="rounded-md border border-[#FF7900]/30 bg-[#FF7900]/10 px-2 py-0.5 font-mono text-[10px] text-[#FF7900]">
          Preview Area
        </span>
      </div>
      <div className="relative flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/15 text-[#FF7900]">
          <PortfolioIcon name={project.icon} className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{project.title}</p>
          <p className="text-xs text-gray-400">{project.tagline}</p>
        </div>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <FadeIn delay={index * 0.07} className="h-full">
      <motion.article
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="glass-panel group flex h-full flex-col justify-between rounded-2xl border border-white/10 p-5 transition-all duration-300 hover:border-[#FF7900]/55 hover:shadow-[0_0_32px_rgba(255,121,0,0.16)]"
      >
        <div className="space-y-4">
          <ProjectPreview project={project} />

          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FF7900]">
              {project.title}
            </h3>
            <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
              {project.description}
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-white/8 bg-white/[0.02] p-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF7900]">
                Problem
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-gray-300">
                {project.problemStatement}
              </p>
            </div>
            <div className="border-t border-white/8 pt-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF7900]">
                Solution
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-gray-300">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          <ul className="space-y-1.5">
            {project.keyFeatures.slice(0, 2).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-gray-400"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <ProjectActionButtons project={project} compact />
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7900] px-3 py-1.5 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#ff8c24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </motion.article>
    </FadeIn>
  );
}

/**
 * Featured Projects showcase section with interactive Detailed Project View modal.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-14 sm:py-16">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Intelligent Systems & Cloud Applications"
            description="Selected AI/ML, conversational assistant, and cloud-based software builds with architecture breakdowns."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </Container>

      {/* Detailed Project View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel orange-glow-border relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-5">
                <div className="pr-10">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#FF7900]">
                    {selectedProject.tagline}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <ProjectPreview project={selectedProject} />

                <p className="text-sm leading-relaxed text-gray-300">
                  {selectedProject.description}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                      Proposed Solution
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-gray-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#FF7900]">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <ProjectActionButtons project={selectedProject} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
