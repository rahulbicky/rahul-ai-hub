"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Loader2, Play, RotateCcw, Sparkles } from "lucide-react";

function scoreChunk(chunk: string, query: string): number {
  const qTerms = query
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  if (qTerms.length === 0) return 0;
  const cLower = chunk.toLowerCase();
  return qTerms.filter((t) => cLower.includes(t)).length;
}

export function RagSimulatorExperiment() {
  const [docsText, setDocsText] = useState(
    "FutureBox seals personal digital capsules in PostgreSQL with server-side UTC time-locking.\n\nManasBot isolates tenant knowledge bases using pgvector HNSW indexes and local FastEmbed ONNX embeddings.\n\nMulti-Agent AI Research Assistant routes queries through LangGraph StateGraph and verifies claims against FAISS chunks."
  );
  const [question, setQuestion] = useState(
    "How does ManasBot isolate tenant knowledge bases?"
  );
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<{
    mode: "llm" | "fallback";
    text: string;
    cited: number[];
  } | null>(null);

  const rankedChunks = useMemo(() => {
    const chunks = docsText
      .split(/\n{2,}/)
      .map((c) => c.trim())
      .filter(Boolean)
      .slice(0, 6);

    return chunks
      .map((text, idx) => ({
        index: idx + 1,
        text,
        score: scoreChunk(text, question),
      }))
      .sort((a, b) => b.score - a.score);
  }, [docsText, question]);

  const generate = async () => {
    if (rankedChunks.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/playground", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experiment: "rag",
          question,
          chunks: rankedChunks.map((c) => c.text),
        }),
      });
      const data = (await res.json()) as {
        mode?: "llm" | "fallback";
        result?: { answer: string; citedIndices: number[] };
      };
      if (data.result) {
        setAnswer({
          mode: data.mode ?? "fallback",
          text: data.result.answer,
          cited: data.result.citedIndices,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        rows={5}
        value={docsText}
        onChange={(e) => setDocsText(e.target.value)}
        placeholder="Separate sample documents with blank lines..."
        aria-label="Sample documents for RAG chunking"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] p-3.5 text-xs text-white focus:border-[#FF7900] focus:outline-none"
      />
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        aria-label="RAG query"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-300">
          Browser-Side Chunking &amp; Lexical Ranking ({rankedChunks.length}{" "}
          chunks)
        </p>
        <div className="grid gap-2">
          {rankedChunks.map((c) => (
            <div
              key={c.index}
              className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#06080f] p-3 text-xs"
            >
              <span className="text-slate-300">
                <strong className="text-[#FF7900]">Chunk {c.index}:</strong>{" "}
                {c.text}
              </span>
              <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                hits: {c.score}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={generate}
        disabled={loading || rankedChunks.length === 0}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Sparkles className="h-3.5 w-3.5" />
        )}
        <span>Generate Grounded Answer</span>
      </button>

      {answer && (
        <div className="rounded-xl border border-white/10 bg-[#06080f] p-4 text-xs">
          <div className="flex justify-between">
            <span className="font-bold text-[#FF7900]">Grounded Answer</span>
            <span className="font-mono text-[10px] text-slate-400">
              Mode: {answer.mode === "llm" ? "Live Groq AI" : "Fallback"}
            </span>
          </div>
          <p className="mt-2 text-slate-200">{answer.text}</p>
        </div>
      )}
    </div>
  );
}

const AGENT_STAGES = [
  {
    id: "researcher",
    name: "Researcher Agent",
    detail: "Gathers relevant document chunks and metadata queries.",
  },
  {
    id: "analyzer",
    name: "Analyzer Agent",
    detail: "Extracts structured findings, comparisons, and gaps.",
  },
  {
    id: "verifier",
    name: "Verifier Agent",
    detail: "Checks numerical & URL grounding against retrieved evidence.",
  },
  {
    id: "writer",
    name: "Writer Agent",
    detail: "Synthesizes a concise, cited response for the user.",
  },
];

export function MultiAgentSimulationExperiment() {
  const [topic, setTopic] = useState(
    "Compare FAISS per-thread RAG vs ungrounded LLM responses"
  );
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);

  const runSimulation = () => {
    if (running) return;
    setRunning(true);
    setActiveStep(0);
    [1, 2, 3].forEach((step, idx) => {
      window.setTimeout(() => {
        setActiveStep(step);
        if (step === 3) {
          setRunning(false);
        }
      }, (idx + 1) * 550);
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
        <strong>Educational Simulation:</strong> Demonstrates the 4-stage
        Researcher → Analyzer → Verifier → Writer pipeline locally in the
        browser (separate from the production LangGraph FastAPI backend).
      </p>

      <input
        type="text"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        aria-label="Simulated workflow topic"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {AGENT_STAGES.map((stage, idx) => {
          const done = activeStep > idx || (!running && activeStep === 3);
          const current = running && activeStep === idx;
          return (
            <div
              key={stage.id}
              className={`rounded-xl border p-4 text-xs transition-colors ${
                current
                  ? "border-[#FF7900] bg-[#FF7900]/15"
                  : done
                    ? "border-emerald-500/45 bg-emerald-500/10"
                    : "border-white/10 bg-[#06080f]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{stage.name}</span>
                {done && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                {current && (
                  <Loader2 className="h-4 w-4 animate-spin text-[#FF7900]" />
                )}
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                {stage.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={runSimulation}
          disabled={running}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Run Pipeline Simulation</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveStep(-1);
            setRunning(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-2 text-xs text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
