"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/contact" },
];

const EXPERTISE_LINKS = [
  { label: "Generative AI & RAG", href: "/#skills" },
  { label: "Deep Learning", href: "/#skills" },
  { label: "Full-Stack Engineering", href: "/#skills" },
  { label: "Voice & Conversational AI", href: "/#skills" },
  { label: "Computer Vision", href: "/#skills" },
  { label: "APIs & Inference Systems", href: "/#skills" },
];

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function KaggleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358" />
    </svg>
  );
}

export function Footer() {
  const [localTime, setLocalTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("--:--");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      data-band="dark"
      className="relative overflow-hidden bg-[var(--bg)] text-[var(--ink)]"
    >
      <div className="site-container">
        {/* Top subtle divider spanning the full footer width */}
        <div className="h-px w-full bg-[var(--border)]" />

        {/* Upper Asymmetric Layout: Brand/Meta Left + 3 Numbered Columns Right */}
        <div className="grid gap-12 pb-16 pt-14 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          {/* Brand & Live Location Column */}
          <div className="lg:col-span-5 lg:pr-12">
            <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.75rem]">
              {SITE_CONFIG.fullName}
            </h2>
            <p className="mt-4 max-w-[380px] text-[15px] leading-[1.65] text-[var(--ink-muted)]">
              AI &amp; ML engineer building generative AI products, RAG
              pipelines, and the full-stack systems they run on.
            </p>

            {/* Hairline rule above metadata */}
            <div className="my-7 h-px w-full max-w-[340px] bg-[var(--border)]" />

            <div className="flex flex-wrap items-start gap-x-12 gap-y-4">
              <div>
                <p className="font-mono-label text-[12px] tracking-[0.02em] text-[var(--ink-subtle)]">
                  Based in
                </p>
                <p className="mt-1.5 text-[14.5px] font-medium text-[var(--ink)]">
                  {SITE_CONFIG.location}
                </p>
              </div>
              <div>
                <p className="font-mono-label text-[12px] tracking-[0.02em] text-[var(--ink-subtle)]">
                  Local time
                </p>
                <p className="mt-1.5 font-mono-label text-[14px] tabular-nums">
                  <span className="font-medium text-[var(--ink)]">{localTime}</span>{" "}
                  <span className="text-[var(--ink-subtle)]">GMT+5:30</span>
                </p>
              </div>
            </div>
          </div>

          {/* 3 Numbered Navigation Columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {/* 01 Explore */}
            <div>
              <h3 className="flex items-center gap-2 font-mono-label text-[12.5px] tracking-[0.02em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent-text)]">01</span>
                <span>Explore</span>
              </h3>
              <ul className="mt-6 space-y-4 text-[15.5px] text-[var(--ink-muted)]">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[var(--ink)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 02 Expertise */}
            <div>
              <h3 className="flex items-center gap-2 font-mono-label text-[12.5px] tracking-[0.02em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent-text)]">02</span>
                <span>Expertise</span>
              </h3>
              <ul className="mt-6 space-y-4 text-[15.5px] text-[var(--ink-muted)]">
                {EXPERTISE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[var(--ink)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 03 Connect */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="flex items-center gap-2 font-mono-label text-[12.5px] tracking-[0.02em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent-text)]">03</span>
                <span>Connect</span>
              </h3>
              <ul className="mt-6 space-y-4 text-[15.5px] text-[var(--ink-muted)]">
                <li>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0 text-[var(--ink-subtle)]" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-[var(--ink-subtle)]" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.xUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <XIcon className="h-[15px] w-[15px] shrink-0 text-[var(--ink-subtle)]" />
                    <span>X</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.kaggleUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <KaggleIcon className="h-[14px] w-[14px] shrink-0 text-[var(--ink-subtle)]" />
                    <span>Kaggle</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--ink-subtle)]" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Uncropped Signature Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none pb-5 pt-2"
        >
          <svg
            viewBox="0 0 1200 118"
            className="block h-auto w-full overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="0"
              y="104"
              textLength="1200"
              lengthAdjust="spacing"
              style={{ fill: "var(--watermark)" }}
              className="font-display text-[132px] font-bold uppercase tracking-[-0.02em]"
            >
              {SITE_CONFIG.fullName}
            </text>
          </svg>
        </div>

        {/* Bottom Copyright & Circular Back-to-Top Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] py-7 sm:flex-row sm:items-center">
          <p className="font-mono-label text-[12.5px] tracking-[0.015em] text-[var(--ink-subtle)]">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-3.5 text-[13.5px] font-medium text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
          >
            <span>Back to top</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink-muted)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)]">
              <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
