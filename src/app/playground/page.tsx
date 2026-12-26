import type { Metadata } from "next";
import { Cpu } from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { PlatformHeader } from "@/components/layout/PlatformHeader";
import { PlaygroundLoader } from "@/components/playground/PlaygroundLoader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "AI Playground — 7 Interactive AI & ML Experiments",
  description:
    "Interactive AI Playground by Rahul Kumar: test Sentiment Analysis, Claim Verification, RAG Simulation, Multi-Agent Workflow, Q-Learning Gridworld, AI Summarizer, and Prompt Engineering.",
  alternates: { canonical: "/playground" },
  openGraph: {
    title: "AI Playground — Rahul Kumar",
    description:
      "7 interactive AI, NLP, RAG, and Reinforcement Learning experiments built with Groq and browser-side computation.",
    url: `${SITE_URL}/playground`,
    type: "website",
  },
};

export default function AIPlaygroundPage() {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <PlatformHeader />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container className="space-y-8">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "AI Playground", href: "/playground" },
            ]}
          />

          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-1 text-xs font-semibold text-[#FF7900]">
              <Cpu className="h-3.5 w-3.5" />
              Interactive AI &amp; ML Laboratory
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI Playground
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Experiment with live Groq-powered NLP/RAG tools, browser-side
              Q-Learning reinforcement learning, and an educational multi-agent
              workflow simulation. Visitor inputs are not stored.
            </p>
          </header>

          <PlaygroundLoader />
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
