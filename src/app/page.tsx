import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ParticleWaveBackground } from "@/components/visuals/ParticleWaveBackground";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#080808] text-white">
      <ParticleWaveBackground />
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ResearchSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
      <AskRahulAI />
    </div>
  );
}
