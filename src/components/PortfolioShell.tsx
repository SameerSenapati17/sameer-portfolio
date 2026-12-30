"use client";

import { useCallback, useState } from "react";
import { IntroLoader } from "@/components/IntroLoader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { CanvasTeaserSection } from "@/components/CanvasTeaserSection";
import { Footer } from "@/components/Footer";

export function PortfolioShell() {
  const [introReady, setIntroReady] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <>
      <IntroLoader onComplete={handleIntroComplete} />
      <Navbar />
      <main>
        <HeroSection ready={introReady} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
        <CanvasTeaserSection />
      </main>
      <Footer />
    </>
  );
}
