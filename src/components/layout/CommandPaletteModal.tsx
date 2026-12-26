"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CornerDownLeft,
  FileText,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Network,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { allProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

interface CommandItem {
  id: string;
  label: string;
  category: string;
  keywords: string;
  href?: string;
  external?: boolean;
  action?: () => void;
  icon: "home" | "user" | "projects" | "research" | "academic" | "recruiter" | "matcher" | "lab" | "graph" | "resume" | "contact" | "ai";
}

function renderIcon(icon: CommandItem["icon"]) {
  const cls = "h-4 w-4 text-[#FF7900]";
  switch (icon) {
    case "home":
      return <Home className={cls} />;
    case "user":
      return <User className={cls} />;
    case "projects":
      return <FolderGit2 className={cls} />;
    case "research":
      return <FlaskConical className={cls} />;
    case "academic":
      return <GraduationCap className={cls} />;
    case "recruiter":
      return <Briefcase className={cls} />;
    case "matcher":
      return <Sparkles className={cls} />;
    case "lab":
      return <FlaskConical className={cls} />;
    case "graph":
      return <Network className={cls} />;
    case "resume":
      return <FileText className={cls} />;
    case "contact":
      return <Mail className={cls} />;
    case "ai":
      return <Sparkles className={cls} />;
  }
}

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Accessible global command palette with keyboard navigation (ArrowUp/Down/Enter/Escape).
 */
export function CommandPaletteModal({
  isOpen,
  onClose,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  const items = useMemo<CommandItem[]>(() => {
    const core: CommandItem[] = [
      {
        id: "home",
        label: "Home",
        category: "Navigation",
        keywords: "home portfolio start",
        href: "/",
        icon: "home",
      },
      {
        id: "about",
        label: "About",
        category: "Navigation",
        keywords: "about bio background iiit lucknow",
        href: "/#about",
        icon: "user",
      },
      {
        id: "projects",
        label: "Projects",
        category: "Navigation",
        keywords: "projects featured manasbot futurebox",
        href: "/#projects",
        icon: "projects",
      },
      {
        id: "research",
        label: "Research",
        category: "Navigation",
        keywords: "research nlp rag papers",
        href: "/#research",
        icon: "research",
      },
      {
        id: "academic",
        label: "Academic Profile",
        category: "Platform",
        keywords: "academic profile iiitl faculty research blogs gallery",
        href: "/profile",
        icon: "academic",
      },
      {
        id: "recruiter",
        label: "Recruiter Hub",
        category: "Platform",
        keywords: "recruiter hiring overview skills qualifications",
        href: "/recruiter",
        icon: "recruiter",
      },
      {
        id: "matcher",
        label: "AI Resume Matcher",
        category: "AI Tools",
        keywords: "ai resume matcher job description fit groq",
        href: "/recruiter/match",
        icon: "matcher",
      },
      {
        id: "playground",
        label: "AI Playground",
        category: "AI Tools",
        keywords: "playground sentiment claim rag gridworld qlearning summarizer prompt",
        href: "/playground",
        icon: "lab",
      },
      {
        id: "lab",
        label: "AI Research Lab",
        category: "Platform",
        keywords: "lab experiments benchmarks rag claim verification",
        href: "/lab",
        icon: "lab",
      },
      {
        id: "explore",
        label: "Interactive Knowledge Graph",
        category: "Platform",
        keywords: "explore knowledge graph skills connections",
        href: "/explore",
        icon: "graph",
      },
      {
        id: "resume",
        label: "Resume (PDF)",
        category: "Actions",
        keywords: "resume cv pdf download",
        href: siteConfig.resumeUrl,
        external: true,
        icon: "resume",
      },
      {
        id: "contact",
        label: "Contact",
        category: "Navigation",
        keywords: "contact email github linkedin leetcode",
        href: "/#contact",
        icon: "contact",
      },
      {
        id: "ask-rahul-ai",
        label: "Ask Rahul AI",
        category: "AI Tools",
        keywords: "chat assistant ai bot ask rahul",
        icon: "ai",
        action: () => {
          window.dispatchEvent(new CustomEvent("open-ask-rahul-ai"));
        },
      },
    ];

    const projectItems: CommandItem[] = allProjects.map((p) => ({
      id: `proj-${p.id}`,
      label: `${p.title} Case Study`,
      category: "Projects",
      keywords: `${p.title} ${p.tagline} ${p.tags.join(" ")}`.toLowerCase(),
      href: `/projects/${p.id}`,
      icon: "projects",
    }));

    return [...core, ...projectItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      const id = window.requestAnimationFrame(() => {
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [isOpen]);

  const executeItem = (item: CommandItem) => {
    onClose();
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#FF7900]/40 bg-[#0B0F19] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onClose();
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) =>
              filtered.length === 0 ? 0 : (prev + 1) % filtered.length
            );
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) =>
              filtered.length === 0
                ? 0
                : (prev - 1 + filtered.length) % filtered.length
            );
          } else if (e.key === "Enter" && filtered[activeIndex]) {
            e.preventDefault();
            executeItem(filtered[activeIndex]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#FF7900]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a page, project, or action (e.g. Recruiter Hub, Lab, Ask Rahul AI)..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate-400">
              No matching commands found.
            </p>
          ) : (
            <ul role="listbox" aria-label="Command results" className="space-y-1">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                        active
                          ? "bg-[#FF7900]/15 text-white"
                          : "text-slate-300 hover:bg-white/[0.04]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {renderIcon(item.icon)}
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span>{item.category}</span>
                        {active && (
                          <CornerDownLeft className="h-3 w-3 text-[#FF7900]" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#0E1424] px-4 py-2 text-[11px] text-slate-400">
          <span>↑↓ Navigate • Enter Open • Esc Close</span>
          <span className="font-mono text-[#FF7900]">Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
