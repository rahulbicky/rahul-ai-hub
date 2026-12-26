"use client";

import { useState } from "react";
import { AlertCircle, Loader2, RotateCcw, Sparkles } from "lucide-react";

async function postExperiment<T>(payload: Record<string, unknown>): Promise<{
  mode: "llm" | "fallback";
  result: T;
  promptUsed?: string;
}> {
  const res = await fetch("/api/playground", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as {
    error?: string;
    mode?: "llm" | "fallback";
    result?: T;
    promptUsed?: string;
  };
  if (!res.ok || !data.result) {
    throw new Error(data.error ?? "Experiment request failed.");
  }
  return {
    mode: data.mode ?? "fallback",
    result: data.result,
    promptUsed: data.promptUsed,
  };
}

export function SentimentExperiment() {
  const [text, setText] = useState(
    "The FastAPI streaming backend and FAISS retrieval pipeline cut response latency in half while keeping citations accurate."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{
    mode: "llm" | "fallback";
    result: { label: string; explanation: string };
  } | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postExperiment<{ label: string; explanation: string }>({
        experiment: "sentiment",
        text,
      });
      setOutput(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        rows={4}
        maxLength={2000}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Sentiment analysis input text"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] p-3.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={run}
          disabled={loading || text.trim().length < 5}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          <span>Analyze Sentiment</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setText("");
            setOutput(null);
            setError(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-2 text-xs text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
      {output && (
        <div className="rounded-xl border border-white/10 bg-[#06080f] p-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#FF7900]">
              Classification: {output.result.label}
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              Mode: {output.mode === "llm" ? "Live Groq AI" : "Deterministic Fallback"}
            </span>
          </div>
          <p className="mt-2 text-slate-300">{output.result.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function ClaimVerificationExperiment() {
  const [claim, setClaim] = useState(
    "The FAISS RAG pipeline improved average fact recall to 0.7500 while using fewer tokens."
  );
  const [evidence, setEvidence] = useState(
    "In Experiment A, adding per-thread FAISS PDF retrieval improved Avg Fact Recall from 0.1250 to 0.7500 and reduced total tokens from 4,628 to 2,367."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{
    mode: "llm" | "fallback";
    result: { verdict: string; explanation: string; evidenceQuotes: string[] };
  } | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postExperiment<{
        verdict: string;
        explanation: string;
        evidenceQuotes: string[];
      }>({ experiment: "claim", claim, evidence });
      setOutput(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-slate-300">
        Evaluates whether the claim is entailed by the supplied evidence only —
        this is <strong className="text-white">evidence-based assessment</strong>,
        not independent world fact-checking.
      </p>
      <input
        type="text"
        maxLength={1000}
        value={claim}
        onChange={(e) => setClaim(e.target.value)}
        placeholder="Enter claim..."
        aria-label="Claim text"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />
      <textarea
        rows={3}
        maxLength={4000}
        value={evidence}
        onChange={(e) => setEvidence(e.target.value)}
        placeholder="Enter supporting evidence..."
        aria-label="Evidence text"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] p-3.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={run}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          <span>Verify Against Evidence</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setClaim("");
            setEvidence("");
            setOutput(null);
            setError(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-2 text-xs text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
      {output && (
        <div className="space-y-2 rounded-xl border border-white/10 bg-[#06080f] p-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#FF7900]">
              Verdict: {output.result.verdict}
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              Mode: {output.mode === "llm" ? "Live Groq AI" : "Lexical Fallback"}
            </span>
          </div>
          <p className="text-slate-300">{output.result.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function SummarizerExperiment() {
  const [text, setText] = useState(
    "ManasBot is a multi-tenant B2B SaaS chatbot platform built with React, TypeScript, FastAPI, PostgreSQL, and pgvector. Businesses ingest private documents and URLs into tenant-isolated vector indexes using local FastEmbed ONNX embeddings, then deploy an embeddable customer support widget grounded in their own knowledge base."
  );
  const [style, setStyle] = useState<"concise" | "bullets" | "executive">("concise");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{
    mode: "llm" | "fallback";
    result: { summary: string; keyPoints: string[] };
  } | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postExperiment<{ summary: string; keyPoints: string[] }>({
        experiment: "summarize",
        text,
        style,
      });
      setOutput(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        rows={4}
        maxLength={5000}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Text to summarize"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] p-3.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-2">
        {(["concise", "bullets", "executive"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStyle(s)}
            className={`rounded-full px-3 py-1 text-xs capitalize ${
              style === s
                ? "bg-[#FF7900] font-semibold text-slate-950"
                : "border border-white/12 text-slate-300"
            }`}
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={run}
          disabled={loading || text.trim().length < 30}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          <span>Summarize</span>
        </button>
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
      {output && (
        <div className="space-y-2 rounded-xl border border-white/10 bg-[#06080f] p-4 text-xs">
          <div className="flex justify-between">
            <span className="font-bold text-[#FF7900]">Summary</span>
            <span className="font-mono text-[10px] text-slate-400">
              Mode: {output.mode === "llm" ? "Live Groq AI" : "Extractive Fallback"}
            </span>
          </div>
          <p className="text-slate-200">{output.result.summary}</p>
          {output.result.keyPoints.length > 0 && (
            <ul className="list-disc space-y-1 pl-4 text-slate-300">
              {output.result.keyPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function PromptLabExperiment() {
  const [task, setTask] = useState(
    "Explain why tenant isolation is critical in multi-tenant RAG systems."
  );
  const [strategy, setStrategy] = useState<
    "zero-shot" | "few-shot" | "structured"
  >("structured");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{
    mode: "llm" | "fallback";
    promptUsed?: string;
    result: { output: string };
  } | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postExperiment<{ output: string }>({
        experiment: "prompt_lab",
        task,
        strategy,
      });
      setOutput(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <input
        type="text"
        maxLength={1500}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        aria-label="Prompt engineering task"
        className="w-full rounded-xl border border-white/12 bg-[#06080f] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7900] focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-2">
        {(["zero-shot", "few-shot", "structured"] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStrategy(st)}
            className={`rounded-full px-3 py-1 text-xs capitalize ${
              strategy === st
                ? "bg-[#FF7900] font-semibold text-slate-950"
                : "border border-white/12 text-slate-300"
            }`}
          >
            {st}
          </button>
        ))}
        <button
          type="button"
          onClick={run}
          disabled={loading}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          <span>Run Prompt</span>
        </button>
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
      {output && (
        <div className="space-y-2 rounded-xl border border-white/10 bg-[#06080f] p-4 text-xs">
          <div className="flex justify-between">
            <span className="font-bold text-[#FF7900]">
              Output ({strategy})
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              Mode: {output.mode === "llm" ? "Live Groq AI" : "Fallback"}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-slate-200">
            {output.result.output}
          </p>
        </div>
      )}
    </div>
  );
}
