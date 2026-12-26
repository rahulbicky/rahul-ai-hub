"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, List, Network } from "lucide-react";
import { engineeringHighlights } from "@/data/engineering";
import { allProjects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { skillGroups } from "@/data/skills";

type NodeKind = "project" | "skill" | "research" | "capability";

interface GraphNode {
  id: string;
  label: string;
  kind: NodeKind;
  summary: string;
  href?: string;
  x: number;
  y: number;
}

interface GraphEdge {
  from: string;
  to: string;
}

const KIND_STYLES: Record<
  NodeKind,
  { color: string; bg: string; label: string }
> = {
  project: {
    color: "#FF7900",
    bg: "rgba(255, 121, 0, 0.18)",
    label: "Project",
  },
  skill: {
    color: "#38BDF8",
    bg: "rgba(56, 189, 248, 0.16)",
    label: "Skill Domain",
  },
  research: {
    color: "#A855F7",
    bg: "rgba(168, 85, 247, 0.16)",
    label: "Research",
  },
  capability: {
    color: "#34D399",
    bg: "rgba(52, 211, 153, 0.16)",
    label: "Capability",
  },
};

function buildGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  // Column 1: Research (x=130)
  researchItems.forEach((r, i) => {
    nodes.push({
      id: `res-${r.id}`,
      label: r.title.length > 26 ? `${r.title.slice(0, 24)}…` : r.title,
      kind: "research",
      summary: `${r.title} (${r.status}): ${r.summary}`,
      href: "/lab",
      x: 130,
      y: 120 + i * 160,
    });
  });

  // Column 2: Engineering Capabilities (x=370)
  const topCaps = engineeringHighlights.slice(0, 6);
  topCaps.forEach((c, i) => {
    const cid = `cap-${c.id}`;
    nodes.push({
      id: cid,
      label: c.title.length > 24 ? `${c.title.slice(0, 22)}…` : c.title,
      kind: "capability",
      summary: c.description,
      href: "/recruiter",
      x: 370,
      y: 75 + i * 82,
    });
    for (const p of c.demonstratedIn) {
      edges.push({ from: cid, to: `proj-${p.id}` });
    }
  });

  // Column 3: Skill Categories (x=620)
  skillGroups.forEach((g, i) => {
    const sid = `skill-${g.id}`;
    nodes.push({
      id: sid,
      label: g.category,
      kind: "skill",
      summary: `${g.usageSummary} (${g.skills.map((s) => s.name).join(", ")})`,
      href: "/#skills",
      x: 620,
      y: 60 + i * 64,
    });
    for (const p of g.usedIn) {
      edges.push({ from: sid, to: `proj-${p.id}` });
    }
  });

  // Column 4: Projects (x=840)
  allProjects.forEach((p, i) => {
    const pid = `proj-${p.id}`;
    nodes.push({
      id: pid,
      label: p.title.length > 24 ? `${p.title.slice(0, 22)}…` : p.title,
      kind: "project",
      summary: p.description,
      href: `/projects/${p.id}`,
      x: 840,
      y: 80 + i * 100,
    });
  });

  // Link research domains to matching projects/skills
  edges.push(
    { from: "res-agentic-rag-verification", to: "proj-multi-ai-research-assistant" },
    { from: "res-agentic-rag-verification", to: "cap-multi-agent-workflows" },
    { from: "res-multilingual-nlp-rag", to: "proj-manasbot" },
    { from: "res-multilingual-nlp-rag", to: "skill-ai-ml" },
    { from: "res-cloud-ml-inference", to: "proj-futurebox" },
    { from: "res-cloud-ml-inference", to: "skill-cloud-devops" }
  );

  // Deduplicate edges
  const seen = new Set<string>();
  const uniqueEdges = edges.filter((e) => {
    const key = `${e.from}->${e.to}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return { nodes, edges: uniqueEdges };
}

/**
 * Interactive SVG Knowledge Graph connecting verified research, capabilities,
 * technical skills, and projects, with an accessible text-list mode.
 */
export function KnowledgeGraphClient() {
  const { nodes, edges } = useMemo(() => buildGraph(), []);
  const [selectedId, setSelectedId] = useState<string>(
    "proj-multi-ai-research-assistant"
  );
  const [kindFilter, setKindFilter] = useState<"all" | NodeKind>("all");
  const [viewMode, setViewMode] = useState<"graph" | "text">("graph");

  const nodeMap = useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];

  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    if (!selectedNode) return set;
    set.add(selectedNode.id);
    for (const e of edges) {
      if (e.from === selectedNode.id) set.add(e.to);
      if (e.to === selectedNode.id) set.add(e.from);
    }
    return set;
  }, [edges, selectedNode]);

  const visibleNodes = useMemo(
    () =>
      kindFilter === "all"
        ? nodes
        : nodes.filter((n) => n.kind === kindFilter),
    [nodes, kindFilter]
  );

  return (
    <div className="space-y-6">
      {/* Filter & View Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter knowledge graph nodes"
        >
          {(["all", "project", "skill", "capability", "research"] as const).map(
            (kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setKindFilter(kind)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  kindFilter === kind
                    ? "bg-[#FF7900] font-semibold text-slate-950"
                    : "border border-white/12 bg-white/[0.03] text-slate-300 hover:border-[#FF7900]"
                }`}
              >
                {kind === "all" ? "All Nodes" : KIND_STYLES[kind].label}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setViewMode("graph")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "graph"
                ? "bg-[#FF7900] text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Network className="h-3.5 w-3.5" />
            <span>Graph</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("text")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "text"
                ? "bg-[#FF7900] text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Accessible Text</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Graph or Accessible Text List */}
        <div className="glass-panel min-w-0 rounded-2xl border border-white/10 p-4 lg:col-span-8">
          {viewMode === "graph" ? (
            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 980 560"
                role="img"
                aria-label="Interactive Knowledge Graph connecting Rahul Kumar's research, capabilities, skills, and projects"
                className="h-auto min-w-[680px] w-full"
              >
                {/* Column Headers */}
                <text x="130" y="28" textAnchor="middle" fill="#A855F7" fontSize="11" fontWeight="700">
                  RESEARCH
                </text>
                <text x="370" y="28" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="700">
                  CAPABILITIES
                </text>
                <text x="620" y="28" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
                  SKILL DOMAINS
                </text>
                <text x="840" y="28" textAnchor="middle" fill="#FF7900" fontSize="11" fontWeight="700">
                  PROJECTS
                </text>

                {/* Edges */}
                {edges.map((edge) => {
                  const from = nodeMap.get(edge.from);
                  const to = nodeMap.get(edge.to);
                  if (!from || !to) return null;
                  const isHighlighted =
                    edge.from === selectedNode?.id ||
                    edge.to === selectedNode?.id;
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={isHighlighted ? "#FF7900" : "rgba(148,163,184,0.22)"}
                      strokeWidth={isHighlighted ? 2 : 1}
                      strokeOpacity={isHighlighted ? 0.9 : 0.45}
                    />
                  );
                })}

                {/* Nodes */}
                {visibleNodes.map((node) => {
                  const style = KIND_STYLES[node.kind];
                  const isSelected = node.id === selectedNode?.id;
                  const isConnected = connectedIds.has(node.id);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isSelected}
                      aria-label={`${style.label}: ${node.label}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={-92}
                        y={-18}
                        width={184}
                        height={36}
                        rx={10}
                        fill={isSelected ? style.color : "#0B1120"}
                        fillOpacity={isSelected ? 0.22 : isConnected ? 0.95 : 0.65}
                        stroke={style.color}
                        strokeWidth={isSelected ? 2.2 : isConnected ? 1.4 : 0.8}
                        strokeOpacity={isSelected || isConnected ? 1 : 0.45}
                      />
                      <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fill="#F8FAFC"
                        fontSize="11"
                        fontWeight={isSelected ? "700" : "500"}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ) : (
            <div className="space-y-3" aria-label="Accessible Knowledge Graph List">
              {visibleNodes.map((node) => {
                const style = KIND_STYLES[node.kind];
                const isSelected = node.id === selectedNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? "border-[#FF7900] bg-[#FF7900]/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <div>
                      <span
                        className="mr-2 rounded px-2 py-0.5 text-[10px] font-semibold"
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        {style.label}
                      </span>
                      <span className="text-xs font-semibold text-white">
                        {node.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Node Inspector */}
        <aside className="glass-panel flex flex-col justify-between rounded-2xl border border-white/10 p-6 lg:col-span-4">
          {selectedNode && (
            <div className="space-y-4">
              <div>
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: KIND_STYLES[selectedNode.kind].bg,
                    color: KIND_STYLES[selectedNode.kind].color,
                  }}
                >
                  {KIND_STYLES[selectedNode.kind].label}
                </span>
                <h2 className="mt-2 text-lg font-bold text-white">
                  {selectedNode.label}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {selectedNode.summary}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-semibold text-slate-200">
                  Connected Nodes ({Math.max(0, connectedIds.size - 1)})
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {Array.from(connectedIds)
                    .filter((id) => id !== selectedNode.id)
                    .map((id) => {
                      const neighbor = nodeMap.get(id);
                      if (!neighbor) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedId(id)}
                          className="rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#FF7900] hover:text-[#FF7900]"
                        >
                          {neighbor.label}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {selectedNode?.href && (
            <div className="mt-6 border-t border-white/10 pt-4">
              <Link
                href={selectedNode.href}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <span>Open Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
