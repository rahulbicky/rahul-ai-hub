"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FileSearch,
  Info,
  Loader2,
  Sparkles,
} from "lucide-react";
import type { MatchOutput } from "@/app/api/recruiter/match/route";

const SAMPLE_JDS = [
  {
    label: "AI / LLM Engineer",
    text: "We are looking for an AI/ML Engineer to build production LLM applications using Python, LangGraph, Retrieval-Augmented Generation (RAG), FAISS or pgvector, and FastAPI streaming backends. Experience with React/TypeScript frontends, evaluation, and hallucination mitigation is a strong plus.",
  },
  {
    label: "Full-Stack AI Developer",
    text: "Seeking a Full-Stack Engineer proficient in React, Next.js, TypeScript, Python (FastAPI or Flask), PostgreSQL, REST APIs, authentication, and cloud deployment on AWS, Render, or Vercel. Experience integrating LLM APIs and vector databases is preferred.",
  },
];

/**
 * Interactive AI Resume Matcher form & evidence-based results viewer.
 * Never persists submitted job descriptions.
 */
export function ResumeMatcherClient() {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"llm" | "fallback" | null>(null);
  const [result, setResult] = useState<MatchOutput | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = jobDescription.trim();
    if (trimmed.length < 30) {
      setError("Please enter at least 30 characters of a job description.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/recruiter/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription: trimmed }),
      });

      const data = (await res.json()) as {
        error?: string;
        mode?: "llm" | "fallback";
        result?: MatchOutput;
      };

      if (!res.ok || !data.result) {
        setError(data.error ?? "Unable to evaluate job description right now.");
        return;
      }

      setMode(data.mode ?? "llm");
      setResult(data.result);
    } catch {
      setError("Network error while evaluating job description. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="glass-panel space-y-4 rounded-2xl border border-white/10 p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="jd-input"
            className="text-sm font-semibold text-white"
          >
            Paste Job Description
          </label>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_JDS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  setJobDescription(sample.text);
                  setError(null);
                }}
                className="rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
              >
                Sample: {sample.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          id="jd-input"
          rows={7}
          maxLength={6000}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the role requirements, required technologies, and responsibilities here (30–6,000 characters)..."
          className="w-full rounded-xl border border-white/12 bg-[#06080f] p-4 text-sm text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {jobDescription.trim().length} / 6,000 characters • Submitted text
            is not stored.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing Fit...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Analyze Verified Fit</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </form>

      {result && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF7900]/35 bg-[#FF7900]/10 px-4 py-3 text-xs text-slate-200">
            <span className="inline-flex items-center gap-2">
              <Info className="h-4 w-4 shrink-0 text-[#FF7900]" />
              <span>
                Evidence-based summary generated strictly from Rahul&apos;s
                verified portfolio data (not a validated hiring score).
              </span>
            </span>
            <span className="font-mono text-[11px] text-[#FF7900]">
              Source: {mode === "llm" ? "Groq LLM" : "Keyword Fallback"}
            </span>
          </div>

          {/* Suitability Assessment */}
          <section className="glass-panel rounded-2xl border border-white/10 p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <FileSearch className="h-4 w-4 text-[#FF7900]" />
              Evidence-Based Suitability Assessment
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              {result.suitabilityAssessment}
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Matching Skills */}
            <section className="glass-panel rounded-2xl border border-white/10 p-5">
              <h3 className="text-sm font-bold text-white">
                Matching Verified Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.matchingSkills.length > 0 ? (
                  result.matchingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">
                    No direct skill keyword overlaps identified.
                  </p>
                )}
              </div>
            </section>

            {/* Missing or Unverified Skills */}
            <section className="glass-panel rounded-2xl border border-white/10 p-5">
              <h3 className="text-sm font-bold text-white">
                Missing or Unverified Requirements
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.missingOrUnverifiedSkills.length > 0 ? (
                  result.missingOrUnverifiedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-200"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">
                    No major unverified technologies flagged in this JD.
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Matching Qualifications */}
          {result.matchingQualifications.length > 0 && (
            <section className="glass-panel rounded-2xl border border-white/10 p-5">
              <h3 className="text-sm font-bold text-white">
                Matching Qualifications &amp; Experience
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                {result.matchingQualifications.map((q) => (
                  <li key={q} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7900]" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Supporting Projects */}
          {result.relevantProjects.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-white">
                Supporting Project Case Studies
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {result.relevantProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="glass-panel flex flex-col justify-between rounded-2xl border border-white/10 p-5"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {proj.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {proj.reason}
                      </p>
                    </div>
                    <Link
                      href={proj.caseStudyHref ?? `/projects/${proj.id}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
