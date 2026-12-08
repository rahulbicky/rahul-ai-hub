"use client";

import { ArrowUp, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

/**
 * Professional footer with navigation links, social icons, and a back-to-top button.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const visibleNavItems = siteConfig.navItems.filter(
    (item) => item.href !== "#resume" || Boolean(siteConfig.resumeUrl)
  );

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080808]/90 backdrop-blur-xl">
      <Container className="py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#FF7900]/40 bg-[#FF7900]/10 font-mono text-xs font-bold text-[#FF7900]">
                {siteConfig.shortBrand}
              </span>
              <span className="text-sm font-semibold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs text-gray-400">{siteConfig.title}</p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {visibleNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-gray-400 transition-colors hover:text-[#FF7900]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {siteConfig.socials.email && (
              <a
                href={`mailto:${siteConfig.socials.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
            {siteConfig.socials.githubUrl ? (
              <a
                href={siteConfig.socials.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="GitHub (configurable in src/data/site.ts)"
                title="Configure githubUrl in src/data/site.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <GitHubIcon className="h-4 w-4" />
              </button>
            )}

            {siteConfig.socials.linkedinUrl ? (
              <a
                href={siteConfig.socials.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="LinkedIn (configurable in src/data/site.ts)"
                title="Configure linkedinUrl in src/data/site.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-2 text-xs font-medium text-[#FF7900] transition-all hover:border-[#FF7900] hover:bg-[#FF7900]/20"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-6 text-center text-xs text-gray-500 sm:text-left">
          &copy; 2026 {siteConfig.name}. Built with Next.js, TypeScript &amp;
          Tailwind CSS.
        </div>
      </Container>
    </footer>
  );
}
