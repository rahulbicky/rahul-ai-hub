"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";

const AskRahulAIDrawer = dynamic(
  () => import("./AskRahulAIDrawer").then((mod) => mod.AskRahulAIDrawer),
  { ssr: false }
);

/**
 * Lightweight launcher for Ask Rahul AI. Lazy-loads the full chat drawer
 * (react-markdown, remark-gfm, streaming UI) on demand to keep initial JS lean.
 */
export function AskRahulAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasMountedDrawer, setHasMountedDrawer] = useState(false);

  useEffect(() => {
    const onOpenEvent = () => {
      setHasMountedDrawer(true);
      setIsOpen(true);
    };
    window.addEventListener("open-ask-rahul-ai", onOpenEvent);
    return () => window.removeEventListener("open-ask-rahul-ai", onOpenEvent);
  }, []);

  const handleOpen = () => {
    setHasMountedDrawer(true);
    setIsOpen(true);
  };

  const preloadDrawer = () => {
    void import("./AskRahulAIDrawer");
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          onMouseEnter={preloadDrawer}
          onFocus={preloadDrawer}
          aria-label="Open Ask Rahul AI assistant"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#FF7900]/65 bg-[#0B0F19] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-transform hover:scale-[1.03] hover:border-[#FF7900] hover:bg-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF7900] text-[#0B0F19]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span>Ask Rahul AI</span>
        </button>
      )}

      {hasMountedDrawer && (
        <AskRahulAIDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
