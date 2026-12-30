"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <section
      id="contact"
      data-band="dark"
      className="relative overflow-x-clip border-t border-[var(--border)] bg-[var(--bg)] py-20 text-[var(--ink)] sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 45% at 16% 78%, var(--accent-glow), transparent 68%), radial-gradient(ellipse 44% 42% at 86% 24%, var(--accent-glow), transparent 68%)",
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.03]" />

      <div className="site-container relative z-10">
        {/* Top Meta Row: Matches PROJECTS eyebrow style & alignment */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[var(--accent)]" />
            <span className="font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              CONTACT
            </span>
          </div>

          <p className="font-mono-label inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            {SITE_CONFIG.availability}
          </p>
        </div>

        {/* Middle Horizontal Row: Large Display Headline Left + Circular Accent CTA Right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
        >
          <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.2rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--ink)]">
            Let’s build something
            <br />
            <span className="relative inline-block border-b-[3px] border-[var(--accent)] pb-1 text-[var(--ink)]">
              intelligent
            </span>
            <span className="text-[var(--accent-text)]">.</span>
          </h2>

          {/* Large Circular CTA Button */}
          <div className="shrink-0 lg:pr-4">
            <MagneticButton strength={0.28}>
              <Link
                href="/contact"
                aria-label="Go to contact page"
                className="group relative flex h-28 w-28 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_14px_45px_var(--accent-glow)] transition-transform duration-300 hover:scale-105 sm:h-36 sm:w-36 lg:h-40 lg:w-40"
              >
                <span className="absolute inset-2.5 rounded-full border border-dashed border-current opacity-25 transition-transform duration-500 group-hover:rotate-45" />
                <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-8 sm:w-8" />
              </Link>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Bottom Horizontal Row: Description Left + Action Buttons & Email Right */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between"
        >
          {/* Left Description */}
          <p className="max-w-[48ch] text-[15.5px] leading-[1.68] text-[var(--ink-muted)] sm:text-[16px]">
            Interested in AI/ML internships, research collaborations, or
            full-stack generative AI products? Reach out directly by email or
            connect on GitHub and LinkedIn.
          </p>

          {/* Right Action Buttons + Direct Email */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticButton strength={0.18}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-[14px] font-semibold text-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3.5 text-[14px] font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-[13.5px]">
              <span className="text-[var(--ink-subtle)]">or email</span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="font-mono-label inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--accent-text)]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
