"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Briefcase, Download, FileText } from "lucide-react";
import { CollegeLogo } from "@/components/ui/CollegeLogo";
import { Container } from "@/components/ui/Container";
import { ResumeModal } from "@/components/ui/ResumeModal";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { HeroNeuralBrain } from "@/components/visuals/HeroNeuralBrain";
import { HeroParticleWave } from "@/components/visuals/HeroParticleWave";
import { siteConfig } from "@/data/site";

/**
 * Recruiter-focused Hero Section with IIIT Lucknow identity card,
 * verified tech badges, CTA controls, and geometric-framed portrait.
 */
export function HeroSection() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-20 lg:pt-14"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Introduction Column */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/35 bg-[#FF7900]/10 px-3.5 py-1 text-xs font-medium text-[#FF7900]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7900]" />
                <span>AI/ML Engineering • Agentic AI • Full-Stack Development</span>
              </div>

              <div className="space-y-2.5">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="text-white">{siteConfig.firstName} </span>
                  <span className="bg-gradient-to-r from-[#FF7900] to-[#FF4D00] bg-clip-text text-transparent">
                    {siteConfig.lastName}
                  </span>
                </h1>
                <p className="text-base font-medium text-slate-200 sm:text-lg lg:text-xl">
                  {siteConfig.title}
                </p>
              </div>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {siteConfig.description}
              </p>

              {/* IIIT Lucknow College Identity Card */}
              <div className="glass-panel flex max-w-xl items-center gap-4 rounded-2xl border border-[#FF7900]/25 p-3.5 sm:p-4">
                <CollegeLogo
                  logoPath={siteConfig.college.logoPath}
                  institution={siteConfig.college.name}
                  shortName={siteConfig.college.shortName}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    {siteConfig.college.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {siteConfig.college.degree}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#FF7900]">
                    {siteConfig.college.shortName} • {siteConfig.college.period}
                  </p>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(255,121,0,0.28)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={siteConfig.resumeUrl}
                  download="Rahul_Kumar_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <Download className="h-4 w-4 text-[#FF7900]" />
                  <span>Download Resume</span>
                </a>

                <Link
                  href="/recruiter"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <Briefcase className="h-4 w-4 text-[#FF7900]" />
                  <span>Recruiter Hub</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  aria-label="Preview Resume"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#FF7900]" />
                  <span>Preview</span>
                </button>
              </div>

              {/* Social Links + Compact Technology Badges */}
              <div className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.socials.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/55 hover:text-[#FF7900]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={siteConfig.socials.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/55 hover:text-[#FF7900]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={siteConfig.socials.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/55 hover:text-[#FF7900]"
                  >
                    <LeetCodeIcon className="h-4 w-4" />
                    <span>LeetCode</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {siteConfig.heroTechBadges.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Portrait Column: Neural Brain + Glowing Orange Halo + Full Upper-Body Portrait */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="relative flex items-end justify-center lg:col-span-5"
            >
              <div className="relative flex h-[400px] w-full max-w-[340px] items-end justify-center sm:h-[460px] sm:max-w-[400px] lg:h-[520px] lg:max-w-[450px]">
                {/* Animated Neural Network Brain behind and slightly left of portrait */}
                <div className="pointer-events-none absolute -left-8 top-4 h-52 w-52 opacity-85 sm:-left-16 sm:top-6 sm:h-64 sm:w-64 lg:-left-20 lg:h-72 lg:w-72">
                  <HeroNeuralBrain />
                </div>

                {/* Animated Orange Particle Wave along the lower hero portrait */}
                <div className="pointer-events-none absolute -inset-x-10 bottom-0 h-44 opacity-85 sm:-inset-x-16 sm:h-48">
                  <HeroParticleWave />
                </div>

                {/* Soft ambient orange radial glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[44%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF7900]/22 blur-[75px] sm:h-[360px] sm:w-[360px]"
                />

                {/* Large Neon-Orange Glowing Circular Halo (behind portrait, non-clipping) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[44%] h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#FF7900] shadow-[0_0_45px_rgba(255,121,0,0.65),inset_0_0_32px_rgba(255,121,0,0.22)] sm:h-[330px] sm:w-[330px] lg:h-[365px] lg:w-[365px]"
                />

                {/* Full Upper-Body Portrait in front of the glowing ring */}
                <div className="relative z-10 h-full w-full">
                  <Image
                    src="/images/profile-hero.png"
                    alt={`${siteConfig.name} — ${siteConfig.title}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 450px"
                    className="object-contain object-bottom drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                  />
                  {/* Smooth bottom gradient fade into #06080f with no rectangular edges */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#06080f] via-[#06080f]/70 to-transparent"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
