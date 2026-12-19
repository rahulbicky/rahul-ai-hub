"use client";

import { useState } from "react";
import Link from "next/link";
import { Briefcase, FileText, Mail } from "lucide-react";
import { ResumeModal } from "@/components/ui/ResumeModal";
import {
  FacebookIcon,
  GitHubIcon,
  GoogleScholarIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";
import {
  academicProfileConfig,
  type SocialPlatformEntry,
} from "@/data/academic-profile";

function renderPlatformIcon(id: SocialPlatformEntry["id"]) {
  const cls = "h-4 w-4";
  switch (id) {
    case "portfolio":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "github":
      return <GitHubIcon className={cls} />;
    case "linkedin":
      return <LinkedInIcon className={cls} />;
    case "instagram":
      return <InstagramIcon className={cls} />;
    case "facebook":
      return <FacebookIcon className={cls} />;
    case "leetcode":
      return <LeetCodeIcon className={cls} />;
    case "email":
      return <Mail className={cls} aria-hidden="true" />;
    case "resume":
      return <FileText className={cls} aria-hidden="true" />;
    case "youtube":
      return <YouTubeIcon className={cls} />;
    case "x":
      return <XIcon className={cls} />;
    case "googleScholar":
      return <GoogleScholarIcon className={cls} />;
    case "researchGate":
      return <ResearchGateIcon className={cls} />;
    case "orcid":
      return <OrcidIcon className={cls} />;
  }
}

function getHoverBrandClass(id: SocialPlatformEntry["id"]): string {
  switch (id) {
    case "instagram":
      return "hover:border-[#E4405F] hover:text-[#E4405F]";
    case "facebook":
      return "hover:border-[#1877F2] hover:text-[#1877F2]";
    case "linkedin":
      return "hover:border-[#0A66C2] hover:text-[#0A66C2]";
    case "youtube":
      return "hover:border-[#FF0000] hover:text-[#FF0000]";
    default:
      return "hover:border-[#FF7900] hover:text-[#FF7900]";
  }
}

interface SocialIconRowProps {
  className?: string;
}

/**
 * Compact horizontal row of verified, centrally configurable social icons.
 * Platforms without a valid URL in academicProfileConfig are hidden automatically.
 */
export function SocialIconRow({ className = "" }: SocialIconRowProps) {
  const [resumeOpen, setResumeOpen] = useState(false);

  const visiblePlatforms = academicProfileConfig.socialPlatforms.filter(
    (item) => item.href.trim().length > 0
  );

  const baseClass =
    "group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--acad-border)] bg-[var(--acad-surface)] text-[var(--acad-text)] shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]";

  return (
    <>
      <div
        className={`flex flex-wrap items-center gap-2 ${className}`}
        role="list"
        aria-label="Social and academic profiles"
      >
        {visiblePlatforms.map((item) => {
          if (item.isResume) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setResumeOpen(true)}
                aria-label={item.label}
                title={item.label}
                className={`${baseClass} ${getHoverBrandClass(item.id)}`}
              >
                {renderPlatformIcon(item.id)}
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#0B132B] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.label}
                </span>
              </button>
            );
          }

          if (!item.external && item.href.startsWith("/")) {
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className={`${baseClass} ${getHoverBrandClass(item.id)}`}
              >
                {renderPlatformIcon(item.id)}
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#0B132B] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              title={item.label}
              className={`${baseClass} ${getHoverBrandClass(item.id)}`}
            >
              {renderPlatformIcon(item.id)}
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#0B132B] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
