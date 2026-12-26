"use client";

import { useState } from "react";
import {
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import {
  MultiAgentSimulationExperiment,
  RagSimulatorExperiment,
} from "./RagAndAgentExperiments";
import { RLGridworldExperiment } from "./RLGridworldExperiment";
import {
  ClaimVerificationExperiment,
  PromptLabExperiment,
  SentimentExperiment,
  SummarizerExperiment,
} from "./TextAndPromptExperiments";

const EXPERIMENTS = [
  {
    id: "sentiment",
    title: "1. Sentiment Analysis",
    badge: "Live Groq AI",
    description: "Classify text tone with structured explanation.",
    icon: MessageSquareText,
  },
  {
    id: "claim",
    title: "2. Claim Verification",
    badge: "Live Groq AI",
    description: "Evaluate a claim strictly against supplied evidence.",
    icon: CheckCircle2,
  },
  {
    id: "rag",
    title: "3. RAG Simulator",
    badge: "Hybrid + AI",
    description: "Chunk documents, rank matches, and generate grounded answers.",
    icon: Database,
  },
  {
    id: "multi-agent",
    title: "4. Multi-Agent Workflow",
    badge: "Simulation",
    description: "Visualize Researcher, Analyzer, Verifier, and Writer stages.",
    icon: Bot,
  },
  {
    id: "rl-gridworld",
    title: "5. RL Gridworld (Q-Learning)",
    badge: "Browser Local",
    description: "Train a Q-Learning agent with adjustable α, γ, and ε.",
    icon: Cpu,
  },
  {
    id: "summarizer",
    title: "6. AI Text Summarizer",
    badge: "Live Groq AI",
    description: "Generate concise, bullet, or executive summaries.",
    icon: FileText,
  },
  {
    id: "prompt-lab",
    title: "7. Prompt Engineering Lab",
    badge: "Live Groq AI",
    description: "Compare zero-shot, few-shot, and structured prompting.",
    icon: Sparkles,
  },
] as const;

type ExperimentId = (typeof EXPERIMENTS)[number]["id"];

/**
 * Interactive 7-experiment AI Laboratory Dashboard.
 */
export function PlaygroundDashboard() {
  const [activeId, setActiveId] = useState<ExperimentId>("sentiment");
  const current =
    EXPERIMENTS.find((e) => e.id === activeId) ?? EXPERIMENTS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Experiment Selector Sidebar */}
      <aside
        aria-label="AI Experiments"
        className="space-y-2 lg:col-span-4"
      >
        {EXPERIMENTS.map((exp) => {
          const Icon = exp.icon;
          const active = exp.id === activeId;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => setActiveId(exp.id)}
              aria-current={active ? "true" : undefined}
              className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-[#FF7900] bg-[#FF7900]/12 shadow-[0_0_24px_rgba(255,121,0,0.12)]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">
                    {exp.title}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-300">
                    {exp.badge}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  {exp.description}
                </p>
              </div>
            </button>
          );
        })}
      </aside>

      {/* Active Experiment Panel */}
      <section className="glass-panel rounded-2xl border border-white/10 p-6 lg:col-span-8">
        <div className="mb-5 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-white">{current.title}</h2>
            <span className="rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF7900]">
              {current.badge}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-300">{current.description}</p>
        </div>

        {activeId === "sentiment" && <SentimentExperiment />}
        {activeId === "claim" && <ClaimVerificationExperiment />}
        {activeId === "rag" && <RagSimulatorExperiment />}
        {activeId === "multi-agent" && <MultiAgentSimulationExperiment />}
        {activeId === "rl-gridworld" && <RLGridworldExperiment />}
        {activeId === "summarizer" && <SummarizerExperiment />}
        {activeId === "prompt-lab" && <PromptLabExperiment />}
      </section>
    </div>
  );
}
