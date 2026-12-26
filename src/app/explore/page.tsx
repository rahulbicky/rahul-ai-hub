import type { Metadata } from "next";
import { Network } from "lucide-react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { KnowledgeGraphLoader } from "@/components/explore/KnowledgeGraphLoader";
import { Footer } from "@/components/layout/Footer";
import { PlatformHeader } from "@/components/layout/PlatformHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Interactive Knowledge Graph — Skills, Research & Projects",
  description:
    "Explore how Rahul Kumar's research domains, engineering capabilities, technical skills, and AI/ML projects connect.",
  alternates: { canonical: "/explore" },
  openGraph: {
    title: "Interactive Knowledge Graph — Rahul Kumar",
    description:
      "Visual and accessible knowledge graph linking AI/ML skills, research, capabilities, and projects.",
    url: `${SITE_URL}/explore`,
    type: "website",
  },
};

export default function ExploreKnowledgeGraphPage() {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <PlatformHeader />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container className="space-y-8">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Portfolio", href: "/" },
              { label: "Knowledge Graph", href: "/explore" },
            ]}
          />

          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-3 py-1 text-xs font-semibold text-[#FF7900]">
              <Network className="h-3.5 w-3.5" />
              Interactive Architecture Map
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Portfolio Knowledge Graph
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Select any node to explore how Rahul&apos;s verified research
              domains, engineering capabilities, technical skills, and projects
              connect. Switch to Accessible Text mode anytime for keyboard-only
              or screen-reader browsing.
            </p>
          </header>

          <KnowledgeGraphLoader />
        </Container>
      </main>

      <Footer />
      <AskRahulAI />
    </div>
  );
}
