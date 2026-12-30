"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { RotateCw, Sparkles } from "lucide-react";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/portfolio";
import profilePortrait from "@/images/IMG_20261230_170613.png";

export function AboutSection() {
  const [flipped, setFlipped] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [canInteract, setCanInteract] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const headingWordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22, mass: 0.5 });
  const parallaxX = useSpring(rawParallaxX, { stiffness: 190, damping: 22, mass: 0.5 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 190, damping: 22, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanInteract(fine && !reduced);
  }, []);

  const handleSectionMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canInteract || e.pointerType !== "mouse" || !sectionRef.current) return;

    // Subtle proximity magnification on the About heading words only
    const radius = 140;
    for (let i = 0; i < headingWordRefs.current.length; i++) {
      const el = headingWordRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (dist < radius) {
        const t = 1 - dist / radius;
        const smooth = t * t * (3 - 2 * t);
        el.style.transform = `scale(${(1 + smooth * 0.085).toFixed(3)}) translateY(${(-smooth * 2.5).toFixed(2)}px)`;
      } else {
        el.style.transform = "scale(1)";
      }
    }
  };

  const handleSectionLeave = () => {
    for (let i = 0; i < headingWordRefs.current.length; i++) {
      const el = headingWordRefs.current[i];
      if (el) el.style.transform = "scale(1)";
    }
  };

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canInteract || e.pointerType !== "mouse" || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = px / 100 - 0.5;
    const ny = py / 100 - 0.5;
    rawRotateY.set(nx * 14);
    rawRotateX.set(-ny * 14);
    rawParallaxX.set(nx * 12);
    rawParallaxY.set(ny * 10);

    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(240px circle at ${px}% ${py}%, var(--accent-glow), transparent 65%)`;
    }
  };

  const handleCardLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawParallaxX.set(0);
    rawParallaxY.set(0);
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  const headingWords = ABOUT_CONTENT.heading.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      data-band="light"
      onPointerMove={handleSectionMove}
      onPointerLeave={handleSectionLeave}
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
          {/* Left Column: Interactive 3D Tilt + Parallax + Flip Card & Floating Labels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[360px] lg:mx-0"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              ref={tiltRef}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="will-change-transform"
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
                    {/* Cursor-following subtle surface lighting highlight */}
                    <div
                      ref={glareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
                    />

                    {/* Top Bar */}
                    <div className="relative z-10 flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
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
                          <motion.div
                            style={{ x: parallaxX, y: parallaxY }}
                            className="relative h-full w-full scale-[1.06]"
                          >
                            <Image
                              src={profilePortrait}
                              alt={`Portrait of ${SITE_CONFIG.fullName}`}
                              fill
                              sizes="(max-width: 640px) 90vw, 340px"
                              priority={false}
                              onError={() => setPhotoFailed(true)}
                              className="object-cover object-[50%_28%]"
                            />
                          </motion.div>
                        )}

                        {/* Subtle bottom scrim for clean text-box separation */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/22 via-black/5 to-transparent"
                        />

                        {/* Overlapping compact identity text box with SS logo inside */}
                        <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-center gap-2.5 rounded-[12px] border border-[var(--border-strong)]/20 bg-[var(--surface)]/92 px-3 py-2 text-left shadow-sm backdrop-blur-md">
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
                    <div className="relative z-10">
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
              {headingWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    headingWordRefs.current[idx] = el;
                  }}
                  className="inline-block origin-bottom transition-transform duration-150 ease-out will-change-transform"
                >
                  {word}
                  {idx < headingWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>

            <p className="font-display max-w-[44ch] text-[clamp(1.2rem,2vw,1.55rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
              {ABOUT_CONTENT.lede}
            </p>

            <div className="max-w-[60ch] space-y-4 text-[16.5px] leading-[1.7] text-[var(--ink-muted)]">
              {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                <motion.p
                  key={para}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {para}
                </motion.p>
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
