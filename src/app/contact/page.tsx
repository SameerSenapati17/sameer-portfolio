import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactPageContent } from "@/components/ContactPageContent";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.fullName}`,
  description: `Get in touch with ${SITE_CONFIG.fullName} for AI/ML internships, research collaborations, or full-stack generative AI products.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ContactPageContent />
      <Footer />
    </>
  );
}
