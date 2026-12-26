"use client";

import Link from "next/link";
import { ArrowUp, Download, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

/**
 * Professional footer with navigation links, verified social links,
 * resume download, and smooth back-to-top action.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06080f]/95 backdrop-blur-xl">
      <Container className="py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#FF7900]/45 bg-[#FF7900]/10 font-mono text-xs font-bold text-[#FF7900]">
                {siteConfig.shortBrand}
              </span>
              <span className="text-sm font-semibold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs text-slate-400">{siteConfig.title}</p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-[#FF7900]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/recruiter"
              className="text-xs font-medium text-[#FF7900] transition-colors hover:underline"
            >
              Recruiter Hub
            </Link>
            <Link
              href="/recruiter/match"
              className="text-xs font-medium text-slate-300 transition-colors hover:text-[#FF7900]"
            >
              AI Matcher
            </Link>
            <Link
              href="/playground"
              className="text-xs font-medium text-slate-300 transition-colors hover:text-[#FF7900]"
            >
              AI Playground
            </Link>
            <Link
              href="/lab"
              className="text-xs font-medium text-slate-300 transition-colors hover:text-[#FF7900]"
            >
              AI Lab
            </Link>
            <Link
              href="/explore"
              className="text-xs font-medium text-slate-300 transition-colors hover:text-[#FF7900]"
            >
              Knowledge Graph
            </Link>
            <Link
              href="/profile"
              className="text-xs font-medium text-[#FF7900] transition-colors hover:underline"
            >
              Academic Profile
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${siteConfig.socials.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.socials.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.socials.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.resumeUrl}
              download="Rahul_Kumar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CV</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-2 text-xs font-medium text-[#FF7900] transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-6 text-center text-xs text-slate-500 sm:text-left">
          &copy; 2026 {siteConfig.name}. Built with Next.js, TypeScript &amp;
          Tailwind CSS.
        </div>
      </Container>
    </footer>
  );
}
