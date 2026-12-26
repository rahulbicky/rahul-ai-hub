"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const PLATFORM_LINKS = [
  { label: "Portfolio", href: "/" },
  { label: "Recruiter Hub", href: "/recruiter" },
  { label: "AI Matcher", href: "/recruiter/match" },
  { label: "Playground", href: "/playground" },
  { label: "AI Lab", href: "/lab" },
  { label: "Graph", href: "/explore" },
  { label: "Academic", href: "/profile" },
];

/**
 * Consistent dark-navy header for standalone platform hubs (/recruiter, /playground, /lab, /explore)
 * with responsive mobile/tablet navigation drawer.
 */
export function PlatformHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080f]/90 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF7900]/45 bg-gradient-to-br from-[#FF7900]/20 to-[#FF4D00]/10 font-mono text-xs font-bold text-[#FF7900]">
            {siteConfig.shortBrand}
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Platform Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PLATFORM_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/recruiter"
                  ? pathname === "/recruiter"
                  : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border border-[#FF7900]/55 bg-[#FF7900]/12 text-[#FF7900]"
                    : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-palette"))
            }
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[10px] sm:inline">⌘K</span>
          </button>

          <a
            href={siteConfig.resumeUrl}
            download="Rahul_Kumar_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-3 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="platform-mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="platform-mobile-nav"
          className="border-t border-white/10 bg-[#06080f]/95 py-3 backdrop-blur-xl lg:hidden"
        >
          <Container>
            <nav
              aria-label="Mobile Platform Navigation"
              className="grid grid-cols-2 gap-2"
            >
              {PLATFORM_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/recruiter"
                      ? pathname === "/recruiter"
                      : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#FF7900]/50 bg-[#FF7900]/12 text-[#FF7900]"
                        : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-[#FF7900]/40 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
