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
        className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_76%_44%,rgba(255,121,0,0.08),transparent_70%)] pb-14 pt-8 sm:pb-18 sm:pt-10 lg:pb-20 lg:pt-12"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Introduction Column */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-5 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/35 bg-[#FF7900]/10 px-3.5 py-1 text-xs font-medium text-[#FF7900]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF7900]" />
                  <span>AI/ML Engineering • Agentic AI • Full-Stack</span>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Open to Opportunities</span>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="text-white">{siteConfig.firstName} </span>
                  <span className="bg-gradient-to-r from-[#FF7900] to-[#FF4D00] bg-clip-text text-transparent">
                    {siteConfig.lastName}
                  </span>
                </h1>
                <p className="text-base font-medium tracking-tight text-slate-200 sm:text-lg lg:text-xl">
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

              {/* Primary CTA Buttons (visually consistent sizing) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#projects"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 text-xs font-semibold text-slate-950 shadow-[0_6px_20px_rgba(255,121,0,0.22)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:text-sm"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={siteConfig.resumeUrl}
                  download="Rahul_Kumar_Resume.pdf"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-4 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#FF7900]" />
                  <span>Download Resume</span>
                </a>

                <Link
                  href="/recruiter"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-xs font-medium text-slate-100 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:text-sm"
                >
                  <Briefcase className="h-4 w-4 text-[#FF7900]" />
                  <span>Recruiter Hub</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  aria-label="Preview Resume"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.02] px-4 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:text-sm"
                >
                  <FileText className="h-4 w-4 text-[#FF7900]" />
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

                <div className="flex max-w-2xl flex-wrap gap-2">
                  {siteConfig.heroTechBadges.map((tech) => (
                    <span
                      key={tech}
                      className="whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Portrait Column: Neural Brain + Refined Orange Halo + Framed Portrait (+10% size) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="relative flex items-center justify-center lg:col-span-5"
            >
              <div className="relative flex h-[380px] w-full max-w-[360px] items-center justify-center sm:h-[440px] sm:max-w-[420px] lg:h-[500px] lg:max-w-[470px]">
                {/* Animated Neural Network Brain behind and upper-left of portrait */}
                <div className="pointer-events-none absolute -left-4 top-2 h-48 w-48 opacity-70 sm:-left-12 sm:top-4 sm:h-60 sm:w-60 lg:-left-14 lg:h-68 lg:w-68">
                  <HeroNeuralBrain />
                </div>

                {/* Animated Orange Particle Wave cleanly anchored at bottom */}
                <div className="pointer-events-none absolute -inset-x-6 bottom-0 h-36 opacity-75 sm:-inset-x-12 sm:h-40">
                  <HeroParticleWave />
                </div>

                {/* Subtle ambient radial glow for visual depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF7900]/12 blur-[90px] sm:h-[380px] sm:w-[380px]"
                />

                {/* Refined Outer Orange Circular Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[304px] w-[304px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#FF7900]/70 shadow-[0_0_28px_rgba(255,121,0,0.28),inset_0_0_20px_rgba(255,121,0,0.12)] sm:h-[368px] sm:w-[368px] lg:h-[404px] lg:w-[404px]"
                />

                {/* Framed Professional Portrait (+10% larger) */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="relative h-[285px] w-[285px] overflow-hidden rounded-full border-2 border-[#FF7900]/80 bg-[#0B1120] shadow-[0_24px_56px_rgba(0,0,0,0.85)] sm:h-[345px] sm:w-[345px] lg:h-[380px] lg:w-[380px]">
                    <Image
                      src={siteConfig.profileImage}
                      alt={`${siteConfig.name} — ${siteConfig.title}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 285px, (max-width: 1024px) 345px, 380px"
                      className="object-cover object-top"
                    />
                  </div>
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
