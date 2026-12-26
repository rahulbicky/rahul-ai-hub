"use client";

import dynamic from "next/dynamic";

const KnowledgeGraphClient = dynamic(
  () =>
    import("./KnowledgeGraphClient").then((mod) => mod.KnowledgeGraphClient),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel h-[520px] animate-pulse rounded-2xl border border-white/10" />
    ),
  }
);

/**
 * Lazy-loaded wrapper for the interactive Knowledge Graph.
 */
export function KnowledgeGraphLoader() {
  return <KnowledgeGraphClient />;
}
