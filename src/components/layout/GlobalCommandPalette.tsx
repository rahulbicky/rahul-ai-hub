"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CommandPaletteModal = dynamic(
  () => import("./CommandPaletteModal").then((mod) => mod.CommandPaletteModal),
  { ssr: false }
);

/**
 * Global keyboard shortcut listener (Ctrl+K / Cmd+K) and custom event bridge
 * that lazy-loads the CommandPaletteModal on demand.
 */
export function GlobalCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const open = () => {
      setHasMounted(true);
      setIsOpen(true);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setHasMounted(true);
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", open);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", open);
    };
  }, []);

  if (!hasMounted) return null;

  return (
    <CommandPaletteModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
  );
}
