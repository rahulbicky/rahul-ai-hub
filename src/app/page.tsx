import { Suspense } from "react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { AllProjectsSection } from "@/components/sections/AllProjectsSection";
import { CodingActivitySection } from "@/components/sections/CodingActivitySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Container } from "@/components/ui/Container";
import { fetchGitHubActivity, fetchLeetCodeStats } from "@/lib/coding-stats";

async function CodingActivityLoader() {
  const [github, leetcode] = await Promise.all([
    fetchGitHubActivity(),
    fetchLeetCodeStats(),
  ]);
  return <CodingActivitySection github={github} leetcode={leetcode} />;
}

function CodingActivityFallback() {
  return (
    <section id="coding-activity" className="relative py-14 sm:py-18">
      <Container>
        <div className="glass-panel h-64 animate-pulse rounded-2xl border border-white/10 p-6" />
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <FeaturedProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <Suspense fallback={<CodingActivityFallback />}>
          <CodingActivityLoader />
        </Suspense>
        <AboutSection />
        <AllProjectsSection />
        <ResearchSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <AskRahulAI />
    </div>
  );
}
