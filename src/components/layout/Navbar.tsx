"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Download, Menu, Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

/**
 * Sticky glassmorphic navigation bar with active section tracking,
 * real social links, Download CV button, and responsive mobile drawer.
 */
const PLATFORM_HUBS = [
  { label: "Recruiter Hub", href: "/recruiter" },
  { label: "AI Resume Matcher", href: "/recruiter/match" },
  { label: "AI Playground", href: "/playground" },
  { label: "AI Research Lab", href: "/lab" },
  { label: "Knowledge Graph", href: "/explore" },
  { label: "Academic Profile", href: "/profile" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hubsOpen, setHubsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navItems.map((item) =>
      item.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080f]/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF7900]/45 bg-gradient-to-br from-[#FF7900]/20 to-[#FF4D00]/10 font-mono text-xs font-bold text-[#FF7900] transition-colors group-hover:border-[#FF7900]">
            {siteConfig.shortBrand}
          </span>
          <span>{siteConfig.name}</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1.5 lg:flex"
        >
          {siteConfig.navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] ${
                  isActive
                    ? "border border-[#FF7900]/55 bg-[#FF7900]/12 text-[#FF7900]"
                    : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="relative">
            <button
              type="button"
              onClick={() => setHubsOpen((prev) => !prev)}
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) {
                  setHubsOpen(false);
                }
              }}
              aria-expanded={hubsOpen}
              className="inline-flex items-center gap-1 rounded-full border border-[#FF7900]/35 bg-[#FF7900]/8 px-3.5 py-1.5 text-xs font-medium text-[#FF7900] transition-all hover:border-[#FF7900] hover:bg-[#FF7900]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
            >
              <span>Platform</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {hubsOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-white/12 bg-[#0B0F19] p-1.5 shadow-2xl">
                {PLATFORM_HUBS.map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    onClick={() => setHubsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-[#FF7900]"
                  >
                    {hub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-palette"))
            }
            aria-label="Open command palette (Ctrl+K)"
            title="Command Palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[10px] sm:inline">⌘K</span>
          </button>
          <a
            href={siteConfig.socials.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <LeetCodeIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.resumeUrl}
            download="Rahul_Kumar_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#06080f]/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="space-y-3 py-4">
              <nav
                aria-label="Mobile Navigation"
                className="grid grid-cols-2 gap-2"
              >
                {siteConfig.navItems.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-[#FF7900]/50 bg-[#FF7900]/12 text-[#FF7900]"
                          : "border-white/8 bg-white/[0.02] text-slate-300 hover:border-[#FF7900]/40 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                {PLATFORM_HUBS.map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/8 px-3 py-2.5 text-center text-xs font-semibold text-[#FF7900] transition-colors hover:border-[#FF7900]"
                  >
                    {hub.label}
                  </Link>
                ))}
              </nav>

              <div className="flex gap-2 border-t border-white/10 pt-3">
                <a
                  href={siteConfig.resumeUrl}
                  download="Rahul_Kumar_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2.5 text-xs font-semibold text-slate-950"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV</span>
                </a>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white"
                >
                  <span>View Resume</span>
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
