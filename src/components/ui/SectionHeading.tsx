import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Consistent section header with neon-orange eyebrow label, white heading, and muted subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl space-y-3", className)}>
      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF7900]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF7900] shadow-[0_0_8px_#FF7900]" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
