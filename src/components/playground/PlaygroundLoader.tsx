"use client";

import dynamic from "next/dynamic";

const PlaygroundDashboard = dynamic(
  () => import("./PlaygroundDashboard").then((mod) => mod.PlaygroundDashboard),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel h-[480px] animate-pulse rounded-2xl border border-white/10" />
    ),
  }
);

export function PlaygroundLoader() {
  return <PlaygroundDashboard />;
}
