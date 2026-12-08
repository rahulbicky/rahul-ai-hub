"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

interface SocialIconLinkProps {
  href: string | null;
  label: string;
  icon: "github" | "linkedin";
}

function SocialIconLink({ href, label, icon }: SocialIconLinkProps) {
  const Icon = icon === "github" ? GitHubIcon : LinkedInIcon;
  const baseClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]";

  if (!href) {
    return (
      <button
        type="button"
        aria-label={`${label} (configure URL in src/data/site.ts)`}
        title={`${label} link configurable in src/data/site.ts`}
        className={baseClass}
      >
        <Icon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={baseClass}
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

/**
 * Sticky glassmorphic top navigation with responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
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

  const visibleNavItems = siteConfig.navItems.filter(
    (item) => item.href !== "#resume" || Boolean(siteConfig.resumeUrl)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF7900]/40 bg-[#FF7900]/10 font-mono text-xs font-bold text-[#FF7900] shadow-[0_0_16px_rgba(255,121,0,0.25)] transition-colors group-hover:bg-[#FF7900]/20">
            {siteConfig.shortBrand}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {visibleNavItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:bg-white/[0.05] hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialIconLink
            href={siteConfig.socials.githubUrl}
            label="GitHub"
            icon="github"
          />
          <SocialIconLink
            href={siteConfig.socials.linkedinUrl}
            label="LinkedIn"
            icon="linkedin"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] lg:hidden"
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
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#080808]/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="py-4">
              <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
                {visibleNavItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:border-[#FF7900]/40 hover:text-[#FF7900]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
