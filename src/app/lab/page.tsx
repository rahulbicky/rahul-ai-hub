import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  ShieldCheck,
} from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { PlatformHeader } from "@/components/layout/PlatformHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { allProjects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "AI Research Lab — Experiments, RAG & Claim Verification",
  description:
    "AI Research Lab of Rahul Kumar (IIIT Lucknow): multi-agent AI systems, RAG, neuro-symbolic claim verification, LLM evaluation benchmarks, and ongoing research directions.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "AI Research Lab — Rahul Kumar",
    description:
      "Verified RAG and claim verification benchmarks, multi-agent methodologies, and ongoing AI research.",
    url: `${SITE_URL}/lab`,
    type: "website",
  },
};

const LAB_DOMAINS = [
  {
    title: "Multi-Agent AI Systems",
    description:
      "Deterministic supervisor routing across specialized Research, RAG, Coding, and Collaborative agents using LangGraph StateGraph.",
    icon: Bot,
  },
  {
    title: "Retrieval-Augmented Generation",
    description:
      "Per-thread FAISS and tenant-isolated pgvector HNSW retrieval with FastEmbed ONNX and HuggingFace all-MiniLM-L6-v2 embeddings.",
    icon: Database,
  },
  {
    title: "Claim Verification",
    description:
      "Hybrid neuro-symbolic verification checking URL provenance and numerical grounding to mitigate LLM hallucinations.",
    icon: ShieldCheck,
  },
  {
    title: "LLM Evaluation",
    description:
      "Controlled experiment suites measuring Fact Recall, Citation Precision, Hallucination Removal Rate, and token efficiency.",
    icon: FlaskConical,
  },
  {
    title: "Reinforcement Learning",
    description:
      "Graduate coursework and algorithmic exploration at IIIT Lucknow in policy evaluation, value iteration, and sequential decision-making.",
    icon: Cpu,
  },
  {
    title: "AI Automation",
    description:
      "MCP tool calling, live academic literature feeds (arXiv, OpenAlex, Semantic Scholar), and SSE-streamed research workflows.",
    icon: Compass,
  },
];

const VERIFIED_BENCHMARKS = [
  {
    experiment: "Experiment A — FAISS Semantic RAG",
    metric: "Avg Fact Recall",
    baseline: "0.1250",
    proposed: "0.7500",
    notes: "Also reduced total prompt/context tokens from 4,628 to 2,367",
  },
  {
    experiment: "Experiment B — Claim Verification",
    metric: "Hallucination Removal Rate",
    baseline: "Unverified",
    proposed: "0.9375",
    notes: "Achieved 1.0000 citation precision",
  },
  {
    experiment: "Experiment B — Claim Verification",
    metric: "Unsupported Numerical Claims",
    baseline: "7",
    proposed: "0",
    notes: "Deterministic grounding via core/verification.py",
  },
  {
    experiment: "Experiment C — Multi-Agent Collaboration",
    metric: "Avg Doc Fact Recall",
    baseline: "0.1667",
    proposed: "1.0000",
    notes: "Improved Citation Presence from 0.0000 to 1.0000",
  },
];

export default function AIResearchLabPage() {
  const researchAssistant = allProjects.find(
    (p) => p.id === "multi-ai-research-assistant"
  );

  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <PlatformHeader />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container className="space-y-12">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "AI Research Lab", href: "/lab" },
            ]}
          />

          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-1 text-xs font-semibold text-[#FF7900]">
              <FlaskConical className="h-3.5 w-3.5" />
              IIIT Lucknow • Applied AI Engineering
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI Research Lab
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Documenting completed empirical evaluations, multi-agent RAG
              methodology, and ongoing research explorations—clearly separating
              verified experimental outcomes from future work.
            </p>
          </header>

          {/* Core Research Domains */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">Research Domains</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LAB_DOMAINS.map((domain) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={domain.title}
                    className="glass-panel rounded-2xl border border-white/10 p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 text-[#FF7900]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white">
                      {domain.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {domain.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Completed & Verified Experiments */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Completed &amp; Verified Experiments
                </span>
                <h2 className="mt-1 text-xl font-bold text-white">
                  Multi-Agent AI Research Assistant Benchmarks
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {researchAssistant?.repoUrl && (
                  <a
                    href={researchAssistant.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF7900]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Repository</span>
                  </a>
                )}
                <Link
                  href="/projects/multi-ai-research-assistant"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-3.5 py-2 text-xs font-semibold text-slate-950"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="glass-panel overflow-hidden rounded-2xl border border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.03] text-slate-300">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Experiment</th>
                      <th className="px-4 py-3 font-semibold">Metric</th>
                      <th className="px-4 py-3 font-semibold">Baseline</th>
                      <th className="px-4 py-3 font-semibold text-[#FF7900]">
                        Implemented System
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        Verified Observation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-200">
                    {VERIFIED_BENCHMARKS.map((row) => (
                      <tr key={`${row.experiment}-${row.metric}`}>
                        <td className="px-4 py-3 font-medium text-white">
                          {row.experiment}
                        </td>
                        <td className="px-4 py-3">{row.metric}</td>
                        <td className="px-4 py-3 font-mono text-slate-400">
                          {row.baseline}
                        </td>
                        <td className="px-4 py-3 font-mono font-bold text-emerald-400">
                          {row.proposed}
                        </td>
                        <td className="px-4 py-3 text-slate-300">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Methodology */}
          <section className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl border border-white/10 p-6">
              <h2 className="text-lg font-bold text-white">
                Research Methodology
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">StateGraph Routing:</strong>{" "}
                  Deterministic supervisor dispatches queries across General,
                  Research, RAG, Coding, and parallel Collaborative workers.
                </li>
                <li>
                  <strong className="text-white">
                    Server-Side Tenant Isolation:
                  </strong>{" "}
                  Binds <code className="text-[#FF7900]">user_id</code> and{" "}
                  <code className="text-[#FF7900]">thread_id</code> via
                  LangGraph <code className="text-[#FF7900]">InjectedState</code>{" "}
                  so LLM tool calls cannot cross-query another user&apos;s FAISS
                  index.
                </li>
                <li>
                  <strong className="text-white">
                    Neuro-Symbolic Claim Verification:
                  </strong>{" "}
                  Cross-checks generated URLs and numerical claims against
                  retrieved chunks, stripping fabricated citations before final
                  output.
                </li>
              </ul>
            </div>

            {/* Ongoing & Planned Research */}
            <div className="glass-panel rounded-2xl border border-white/10 p-6">
              <h2 className="text-lg font-bold text-white">
                Ongoing &amp; Planned Directions
              </h2>
              <div className="mt-3 space-y-3">
                {researchItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-bold text-white">
                        {item.title}
                      </h3>
                      <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.summary}</p>
                  </div>
                ))}
                {researchAssistant?.futureImprovements?.map((planned) => (
                  <div
                    key={planned}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs text-slate-300"
                  >
                    <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      Planned
                    </span>
                    {planned.replace(" (Proposed)", "")}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
