"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCw, Sparkles } from "lucide-react";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/portfolio";
import profilePortrait from "@/images/IMG_20261230_170613.png";

export function AboutSection() {
  const [flipped, setFlipped] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="about"
      data-band="light"
      className="section-pad relative overflow-x-clip border-y border-[var(--border)] bg-[var(--bg-alt)] text-[var(--ink)]"
    >
      <div className="paper-dot-bg pointer-events-none absolute inset-0 opacity-65" />

      <div className="site-container relative z-10">
        {/* Eyebrow */}
        <div className="eyebrow-row mb-12">
          <span className="eyebrow-dash" />
          <span className="eyebrow-text">{ABOUT_CONTENT.eyebrow}</span>
          <span className="eyebrow-rule" />
          <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] sm:inline">
            Profile &amp; Dossier
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          {/* Left Column: Interactive 3D Flip AI Engineer Model Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[360px] lg:mx-0"
          >
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
              aria-label="Flip AI Engineer model card to inspect specification sheet"
              className="flip-scene block aspect-[4/5] w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-alt)]"
            >
              <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
                {/* Front Face */}
                <div className="flip-face flex flex-col justify-between overflow-hidden rounded-[18px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] shadow-[7px_7px_0_0_var(--border-strong)]">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
                    <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)]">
                      <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                      Model Card · {ABOUT_CONTENT.modelCard.version}
                    </span>
                    <span className="font-mono-label inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      Flip
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Center Portrait & Overlapping Identity Box */}
                  <div className="relative flex flex-1 flex-col overflow-hidden p-2.5">
                    <div className="profile-portrait-frame relative h-full w-full flex-1 overflow-hidden rounded-[14px]">
                      {photoFailed ? (
                        <div className="font-display flex h-full w-full items-center justify-center text-4xl font-bold tracking-tight text-[var(--ink)]">
                          {SITE_CONFIG.monogram}
                        </div>
                      ) : (
                        <Image
                          src={profilePortrait}
                          alt={`Portrait of ${SITE_CONFIG.fullName}`}
                          fill
                          sizes="(max-width: 640px) 90vw, 340px"
                          priority={false}
                          onError={() => setPhotoFailed(true)}
                          className="object-cover object-[50%_28%]"
                        />
                      )}

                      {/* Subtle bottom scrim for clean text-box separation */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/22 via-black/5 to-transparent"
                      />

                      {/* Overlapping compact identity text box with SS logo inside */}
                      <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-2.5 rounded-[12px] border border-[var(--border-strong)]/20 bg-[var(--surface)]/92 px-3 py-2 text-left shadow-sm backdrop-blur-md">
                        <span
                          aria-hidden="true"
                          className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-strong)]/30 bg-[var(--accent)] text-[11px] font-bold tracking-tight text-[var(--accent-ink)]"
                        >
                          {SITE_CONFIG.monogram}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display truncate text-[1.02rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                            {SITE_CONFIG.fullName}
                          </h3>
                          <p className="truncate text-[10.5px] font-medium leading-snug text-[var(--ink-muted)]">
                            AI &amp; ML Engineer · Full-Stack Developer
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Meta + Accent Bar */}
                  <div>
                    <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      <span>{ABOUT_CONTENT.modelCard.footerLeft}</span>
                      <span>{ABOUT_CONTENT.modelCard.footerRight}</span>
                    </div>
                    <div className="bg-[var(--accent)] px-5 py-2.5 text-center font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                      {ABOUT_CONTENT.modelCard.tagline}
                    </div>
                  </div>
                </div>

                {/* Back Face — Spec Sheet */}
                <div className="flip-face flip-face-back flex flex-col justify-between overflow-hidden rounded-[18px] border-[1.5px] border-[var(--accent-border)] bg-[var(--surface-elevated)] p-6 text-[var(--ink)] shadow-[7px_7px_0_0_var(--accent)] sm:p-7">
                  <div>
                    <span className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                      Spec Sheet
                    </span>
                    <h3 className="font-display mt-1.5 text-[1.65rem] font-bold leading-tight tracking-[-0.025em] text-[var(--ink)]">
                      Runtime Profile
                    </h3>

                    <div className="mt-5 space-y-4">
                      {ABOUT_CONTENT.modelCard.specs.map((spec) => (
                        <p
                          key={spec.label}
                          className="text-[13.5px] leading-[1.55] text-[var(--ink-muted)]"
                        >
                          <strong className="font-semibold text-[var(--ink)]">
                            {spec.label}:
                          </strong>{" "}
                          {spec.value}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                    <span className="font-mono-label text-[10.5px] tracking-[0.04em] text-[var(--ink-subtle)]">
                      Tap anywhere to flip back
                    </span>
                    <RotateCw className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  </div>
                </div>
              </div>
            </button>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="font-display max-w-[44ch] text-[clamp(1.2rem,2vw,1.55rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
              {ABOUT_CONTENT.lede}
            </p>

            <div className="max-w-[60ch] space-y-4 text-[16.5px] leading-[1.7] text-[var(--ink-muted)]">
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Subtle inline hint */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="font-mono-label inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 text-[11px] font-semibold uppercase tracking-[0.13em] text-[var(--accent-text)] transition-opacity hover:opacity-75"
              >
                {flipped ? "Show Front Identity" : "Inspect Engineer Spec Sheet"}
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
