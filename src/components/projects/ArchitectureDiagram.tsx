"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Info, Layers } from "lucide-react";
import type { ArchitectureDiagramSpec, ArchitectureNode } from "@/types/portfolio";

const LAYER_ORDER: Array<ArchitectureNode["layer"]> = [
  "Client",
  "API & Auth",
  "AI & Orchestration",
  "Data & Infra",
];

const LAYER_COLORS: Record<ArchitectureNode["layer"], string> = {
  Client: "border-cyan-400/35 text-cyan-300 bg-cyan-400/10",
  "API & Auth": "border-[#FF7900]/40 text-[#FF7900] bg-[#FF7900]/10",
  "AI & Orchestration": "border-purple-400/35 text-purple-300 bg-purple-400/10",
  "Data & Infra": "border-emerald-400/35 text-emerald-300 bg-emerald-400/10",
};

interface ArchitectureDiagramProps {
  spec: ArchitectureDiagramSpec;
}

/**
 * Interactive layered system architecture diagram with clickable component
 * inspection and clear distinction between implemented and optional services.
 */
export function ArchitectureDiagram({ spec }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(
    spec.nodes[0]?.id ?? ""
  );

  const selectedNode =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  const groupedLayers = LAYER_ORDER.map((layer) => ({
    layer,
    nodes: spec.nodes.filter((n) => n.layer === layer),
  })).filter((g) => g.nodes.length > 0);

  return (
    <div className="glass-panel space-y-5 rounded-2xl border border-white/10 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold text-white sm:text-lg">
            <Layers className="h-4 w-4 text-[#FF7900]" />
            <span>Interactive System Architecture</span>
          </h3>
          <p className="mt-1 text-xs text-slate-400">{spec.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Implemented
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2 w-2 rounded-full border border-dashed border-slate-400" />
            Optional Adapter
          </span>
        </div>
      </div>

      {/* Responsive Layered Flow Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {groupedLayers.map((group, groupIdx) => (
          <div key={group.layer} className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${LAYER_COLORS[group.layer]}`}
              >
                {group.layer}
              </span>
              {groupIdx < groupedLayers.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 text-slate-500 xl:block"
                />
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2.5">
              {group.nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const isOptional = node.status === "optional";

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] ${
                      isOptional ? "border-dashed" : "border-solid"
                    } ${
                      isSelected
                        ? "border-[#FF7900] bg-[#FF7900]/12 shadow-[0_0_20px_rgba(255,121,0,0.16)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white sm:text-sm">
                        {node.label}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                          isOptional
                            ? "border border-slate-500/40 text-slate-400"
                            : "bg-emerald-500/15 text-emerald-300"
                        }`}
                      >
                        {isOptional ? "Optional" : "Active"}
                      </span>
                    </div>
                    <span className="mt-1 text-[11px] text-slate-400">
                      {node.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Component Detail Inspector */}
      {selectedNode && (
        <div
          aria-live="polite"
          className="rounded-xl border border-[#FF7900]/30 bg-[#080c16]/90 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {selectedNode.status === "optional" ? (
                <Info className="h-4 w-4 text-slate-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-[#FF7900]" />
              )}
              <span className="text-sm font-semibold text-white">
                {selectedNode.label}
              </span>
              <span className="font-mono text-xs text-slate-400">
                ({selectedNode.layer})
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#FF7900]">
              {selectedNode.status === "optional"
                ? "Optional Supported Service"
                : "Implemented Component"}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {selectedNode.details}
          </p>
        </div>
      )}
    </div>
  );
}
