"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useAcademicTheme } from "./AcademicThemeProvider";
import { academicProfileConfig } from "@/data/academic-profile";

const academicNavLinks = [
  { label: "Home", href: "/profile" },
  { label: "About", href: "/profile/about" },
  { label: "Research", href: "/profile/research" },
  { label: "Projects", href: "/profile/projects" },
  { label: "Blogs", href: "/profile/blogs" },
  { label: "Gallery", href: "/profile/gallery" },
  { label: "Contact", href: "/profile/contact" },
];

/**
 * Clean, compact deep-navy navigation bar shared across all /profile/* routes.
 */
export function AcademicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useAcademicTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B132B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/profile"
          className="group flex items-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF7900]/70 bg-[#FF7900]/15 font-mono text-xs font-bold tracking-wider text-[#FF7900] transition-colors group-hover:bg-[#FF7900] group-hover:text-[#0B132B]">
            {academicProfileConfig.shortBrand}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-white">
              {academicProfileConfig.name}
            </span>
            <span className="block text-[11px] font-medium text-slate-300">
              {academicProfileConfig.institutionShort}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Academic Website Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {academicNavLinks.map((item) => {
            const isActive =
              item.href === "/profile"
                ? pathname === "/profile"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] ${
                  isActive
                    ? "bg-[#FF7900]/15 text-[#FF7900]"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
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
            title="Command Palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900] hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[10px] sm:inline">⌘K</span>
          </button>

          <Link
            href="/"
            aria-label="Back to Personal Portfolio"
            title="Personal Portfolio (/)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#FF7900] hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <Briefcase className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            title={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#FF7900] hover:text-[#FF7900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="academic-mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#FF7900] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="academic-mobile-nav"
          className="border-t border-white/10 bg-[#0B132B] px-4 py-4 lg:hidden"
        >
          <nav
            aria-label="Mobile Academic Navigation"
            className="grid grid-cols-2 gap-2"
          >
            {academicNavLinks.map((item) => {
              const isActive =
                item.href === "/profile"
                  ? pathname === "/profile"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-[#FF7900]/60 bg-[#FF7900]/15 text-[#FF7900]"
                      : "border-white/10 bg-white/5 text-slate-200 hover:border-[#FF7900]/50 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 border-t border-white/10 pt-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF7900] px-3 py-2 text-xs font-semibold text-slate-950"
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Visit Recruiter Portfolio</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
