"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { NeuralBrain } from "@/components/visuals/NeuralBrain";
import { siteConfig } from "@/data/site";

interface HeroSocialButtonProps {
  href: string | null;
  label: string;
  icon: "github" | "linkedin";
}

function HeroSocialButton({ href, label, icon }: HeroSocialButtonProps) {
  const Icon = icon === "github" ? GitHubIcon : LinkedInIcon;
  const className =
    "inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-gray-200 transition-all hover:border-[#FF7900]/60 hover:bg-[#FF7900]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]";

  if (!href) {
    return (
      <button
        type="button"
        aria-label={`${label} (configure URL in src/data/site.ts)`}
        title={`${label} URL can be configured in src/data/site.ts`}
        className={className}
      >
        <Icon className="h-4 w-4 text-[#FF7900]" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Icon className="h-4 w-4 text-[#FF7900]" />
      <span>{label}</span>
    </a>
  );
}

/**
 * Compact futuristic AI/ML Engineer hero section with glowing orange halo,
 * neural network brain backdrop, and blended upper-body portrait.
 */
export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const resumeButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-[#FF7900] hover:bg-[#FF7900]/20 hover:shadow-[0_0_24px_rgba(255,121,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]";

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-16 lg:pt-12"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FF7900]/35 bg-[#FF7900]/10 px-3.5 py-1 font-mono text-xs text-[#FF7900]">
              <span className="h-2 w-2 rounded-full bg-[#FF7900] shadow-[0_0_10px_#FF7900]" />
              <span>AI / ML • NLP • Cloud Systems</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-white">{siteConfig.firstName} </span>
                <span className="text-[#FF7900] drop-shadow-[0_0_22px_rgba(255,121,0,0.28)]">
                  {siteConfig.lastName}
                </span>
              </h1>
              <p className="text-lg font-medium text-gray-200 sm:text-xl lg:text-2xl">
                {siteConfig.title}
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base lg:text-lg">
              {siteConfig.description}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-semibold text-[#080808] shadow-[0_0_28px_rgba(255,121,0,0.38)] transition-all hover:bg-[#ff8c24] hover:shadow-[0_0_36px_rgba(255,121,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {siteConfig.resumeUrl && (
                <a
                  href={siteConfig.resumeUrl}
                  download
                  className={resumeButtonClass}
                >
                  <Download className="h-4 w-4 text-[#FF7900]" />
                  <span>Download Resume</span>
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3">
              <HeroSocialButton
                href={siteConfig.socials.githubUrl}
                label="GitHub"
                icon="github"
              />
              <HeroSocialButton
                href={siteConfig.socials.linkedinUrl}
                label="LinkedIn"
                icon="linkedin"
              />
            </div>
          </motion.div>

          {/* Right Visual: Neural Brain + Glowing Orange Halo + Blended Upper-Body Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            <div className="relative flex h-[330px] w-[280px] items-end justify-center sm:h-[390px] sm:w-[340px] lg:h-[420px] lg:w-[360px]">
              {/* Animated Neural Network Brain behind the portrait */}
              <div className="pointer-events-none absolute -inset-x-10 -top-6 bottom-6 opacity-85">
                <NeuralBrain />
              </div>

              {/* Multi-layered Glowing Orange Halo behind the upper body */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[43%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,121,0,0.48)_0%,rgba(255,121,0,0.18)_48%,rgba(255,121,0,0)_74%)] blur-2xl sm:h-80 sm:w-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[43%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF7900]/35 shadow-[0_0_60px_rgba(255,121,0,0.34)] sm:h-72 sm:w-72"
              />

              {/* Sharp, background-removed upper-body portrait with natural edge blend */}
              <div className="relative z-10 h-full w-full">
                <Image
                  src={siteConfig.profileImage}
                  alt={`${siteConfig.name} — ${siteConfig.title}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 360px"
                  className="object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.9)]"
                />
                {/* Soft bottom & side edge blend into #080808 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#080808]/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#080808]/60 to-transparent"
                />
              </div>
            </div>

            {/* Floating AI/ML, NLP, Cloud & Research Panel */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass-panel orange-glow-border relative z-20 -mt-8 w-full max-w-md rounded-2xl p-3.5"
            >
              <div className="grid grid-cols-2 gap-2.5">
                {siteConfig.floatingHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF7900]/30 bg-[#FF7900]/10 text-[#FF7900]">
                      <PortfolioIcon name={item.icon} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
