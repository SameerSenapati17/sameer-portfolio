import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProjectsPageContent } from "@/components/ProjectsPageContent";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${SITE_CONFIG.fullName}`,
  description: `Full archive of AI/ML systems, full-stack projects, and open-source contributions by ${SITE_CONFIG.fullName}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <ProjectsPageContent />
      <Footer />
    </>
  );
}
