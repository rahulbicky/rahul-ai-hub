import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface CollegeLogoProps {
  logoPath?: string | null;
  institution: string;
  shortName?: string;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Displays the official college logo when provided in public/images,
 * or a clean institutional emblem fallback.
 */
export function CollegeLogo({
  logoPath,
  institution,
  shortName,
  size = "md",
  className,
}: CollegeLogoProps) {
  const dims = size === "sm" ? "h-10 w-10" : "h-12 w-12";

  if (logoPath) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-1",
          dims,
          className
        )}
      >
        <Image
          src={logoPath}
          alt={`${institution} logo`}
          fill
          sizes="48px"
          className="object-contain p-0.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${institution} emblem`}
      className={cn(
        "flex shrink-0 flex-col items-center justify-center rounded-xl border border-[#FF7900]/40 bg-gradient-to-br from-[#FF7900]/20 to-[#FF4D00]/10 text-[#FF7900]",
        dims,
        className
      )}
    >
      <GraduationCap className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
      {shortName && (
        <span className="mt-0.5 font-mono text-[8px] font-bold tracking-wider text-white">
          IIITL
        </span>
      )}
    </div>
  );
}
