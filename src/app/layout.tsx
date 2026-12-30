import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.fullName }],
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "RAG",
    "Deep Learning",
    "Full-Stack Developer",
    "VIT Chennai",
    SITE_CONFIG.fullName,
  ],
  openGraph: {
    type: "profile",
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
    description: SITE_CONFIG.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#090b0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Vellore Institute of Technology, Chennai",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Retrieval-Augmented Generation",
      "Deep Learning",
      "Full-Stack Web Development",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${spaceGrotesk.variable} ${geist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('sameer-portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.documentElement.classList.toggle('light',t==='light');document.documentElement.classList.toggle('dark',t==='dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <CustomCursor />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
