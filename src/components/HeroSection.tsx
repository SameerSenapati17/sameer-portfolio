"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_STATS, SITE_CONFIG } from "@/data/portfolio";
import { HeroCubeMatrix } from "@/components/HeroCubeMatrix";
import { HeroAmbientShapes } from "@/components/HeroAmbientShapes";
import { MagneticButton } from "@/components/MagneticButton";

interface HeroSectionProps {
  ready: boolean;
}

/**
 * Character-level proximity fisheye magnification for display headings.
 */
function FisheyeWord({
  text,
  pointer,
  canMagnify,
  radius = 160,
  maxScale = 0.14,
  className = "",
}: {
  text: string;
  pointer: { x: number; y: number } | null;
  canMagnify: boolean;
  radius?: number;
  maxScale?: number;
  className?: string;
}) {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!canMagnify) return;
    for (let i = 0; i < charRefs.current.length; i++) {
      const el = charRefs.current[i];
      if (!el) continue;
      if (!pointer) {
        el.style.transform = "scale(1)";
        continue;
      }
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
      if (dist < radius) {
        const t = 1 - dist / radius;
        const smooth = t * t * (3 - 2 * t);
        const scale = 1 + smooth * maxScale;
        el.style.transform = `scale(${scale.toFixed(3)}) translateY(${(-smooth * 3).toFixed(2)}px)`;
      } else {
        el.style.transform = "scale(1)";
      }
    }
  }, [pointer, canMagnify, radius, maxScale]);

  return (
    <span className={`inline-flex ${className}`}>
      {text.split("").map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          ref={(el) => {
            charRefs.current[idx] = el;
          }}
          className="inline-block origin-bottom transition-transform duration-150 ease-out will-change-transform"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Word-level proximity fisheye magnification for body/eyebrow/stat copy
 * so natural wrapping and readability stay crisp with zero layout shift.
 */
function FisheyePhrase({
  text,
  pointer,
  canMagnify,
  radius = 125,
  maxScale = 0.14,
  className = "",
}: {
  text: string;
  pointer: { x: number; y: number } | null;
  canMagnify: boolean;
  radius?: number;
  maxScale?: number;
  className?: string;
}) {
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!canMagnify) return;
    for (let i = 0; i < wordRefs.current.length; i++) {
      const el = wordRefs.current[i];
      if (!el) continue;
      if (!pointer) {
        el.style.transform = "scale(1)";
        continue;
      }
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
      if (dist < radius) {
        const t = 1 - dist / radius;
        const smooth = t * t * (3 - 2 * t);
        const scale = 1 + smooth * maxScale;
        el.style.transform = `scale(${scale.toFixed(3)}) translateY(${(-smooth * 1.8).toFixed(2)}px)`;
      } else {
        el.style.transform = "scale(1)";
      }
    }
  }, [pointer, canMagnify, radius, maxScale]);

  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          ref={(el) => {
            wordRefs.current[idx] = el;
          }}
          className="inline-block origin-center transition-transform duration-150 ease-out will-change-transform"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

export function HeroSection({ ready }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [canMagnify, setCanMagnify] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanMagnify(fine && !reduced);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !heroRef.current || !spotlightRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.opacity = "1";
    spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, var(--accent-glow), transparent 68%)`;
    if (canMagnify) {
      setPointer({ x: e.clientX, y: e.clientY });
    }
  };

  const handlePointerLeave = () => {
    if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
    setPointer(null);
  };

  const easeEditorial = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      ref={heroRef}
      data-band="dark"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[var(--bg)] pt-[calc(var(--nav-h)+2.5rem)] pb-10 text-[var(--ink)]"
    >
      {/* Directional scrolling grid-line matrix + secondary 3D shapes */}
      <HeroCubeMatrix />
      <HeroAmbientShapes />
      <div
        className="hero-warm-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 64% 48% at 50% 0%, var(--accent-glow) 0%, transparent 70%)",
        }}
      />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.035]" />

      {/* Main Centered/Editorial Hero Stack */}
      <div className="site-container relative z-10 my-auto flex flex-col gap-7 py-8 sm:gap-9">
        {/* Location Eyebrow with Rule */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeEditorial }}
          className="flex items-center gap-4"
        >
          <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            <FisheyePhrase
              text={SITE_CONFIG.location}
              pointer={pointer}
              canMagnify={canMagnify}
              radius={110}
              maxScale={0.18}
            />
          </span>
          <span className="h-px w-28 bg-[var(--border-strong)] sm:w-44" />
        </motion.div>

        {/* Giant 2-Line Masked Display Name with proximity fisheye magnification */}
        <h1 className="font-display flex flex-col text-[clamp(3.15rem,12.2vw,9.2rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em]">
          <span className="overflow-hidden pb-1.5">
            <motion.span
              className="block text-[var(--ink)]"
              initial={{ y: "106%", opacity: 0 }}
              animate={ready ? { y: "0%", opacity: 1 } : { y: "106%", opacity: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: easeEditorial }}
            >
              <FisheyeWord
                text={SITE_CONFIG.firstName}
                pointer={pointer}
                canMagnify={canMagnify}
              />
            </motion.span>
          </span>
          <span className="overflow-hidden pb-1.5">
            <motion.span
              className="hero-lastname block text-[var(--accent)]"
              initial={{ y: "106%", opacity: 0 }}
              animate={ready ? { y: "0%", opacity: 1 } : { y: "106%", opacity: 0 }}
              transition={{ duration: 0.78, delay: 0.26, ease: easeEditorial }}
            >
              <FisheyeWord
                text={SITE_CONFIG.lastName}
                pointer={pointer}
                canMagnify={canMagnify}
              />
            </motion.span>
          </span>
        </h1>

        {/* Positioning Headline (with word-level fisheye) + Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.7, delay: 0.38, ease: easeEditorial }}
          className="flex flex-col gap-7 pt-2"
        >
          <p className="font-display max-w-[30ch] text-[clamp(1.3rem,2.7vw,2.15rem)] font-normal leading-[1.22] tracking-[-0.02em] text-[var(--ink-muted)]">
            <FisheyePhrase
              text="Building"
              pointer={pointer}
              canMagnify={canMagnify}
              maxScale={0.14}
            />{" "}
            <strong className="font-semibold text-[var(--ink)]">
              <FisheyePhrase
                text="applied AI systems,"
                pointer={pointer}
                canMagnify={canMagnify}
                maxScale={0.14}
              />
            </strong>{" "}
            <strong className="font-semibold text-[var(--ink)]">
              <FisheyePhrase
                text="RAG pipelines,"
                pointer={pointer}
                canMagnify={canMagnify}
                maxScale={0.14}
              />
            </strong>{" "}
            <FisheyePhrase
              text="and"
              pointer={pointer}
              canMagnify={canMagnify}
              maxScale={0.14}
            />{" "}
            <strong className="font-semibold text-[var(--ink)]">
              <FisheyePhrase
                text="full-stack products"
                pointer={pointer}
                canMagnify={canMagnify}
                maxScale={0.14}
              />
            </strong>{" "}
            <FisheyePhrase
              text="engineered to move beyond notebooks."
              pointer={pointer}
              canMagnify={canMagnify}
              maxScale={0.14}
            />
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <MagneticButton strength={0.22}>
              <a
                href="#projects"
                className="hero-primary-btn group inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <span>See the work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </MagneticButton>

            <MagneticButton strength={0.14}>
              <Link
                href="#desk"
                className="hero-teaser-pill group inline-flex flex-wrap items-center gap-2.5 rounded-full border border-dashed border-[var(--accent-border)] bg-[var(--accent-soft)] py-2.5 pl-4 pr-3 text-[13px] font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <span className="hero-teaser-dot h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
                <span>There’s a far more fun version of this</span>
                <span className="hero-teaser-badge rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.02em] text-[var(--accent-ink)]">
                  highly recommended
                </span>
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Bottom Tabular Stats Strip (with fisheye) + Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.7, delay: 0.52, ease: easeEditorial }}
        className="site-container relative z-10 mt-10"
      >
        <div className="flex flex-col gap-6 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-10 lg:gap-x-12">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-display tabular-nums text-[clamp(1.25rem,2.4vw,1.8rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
                  <FisheyePhrase
                    text={stat.value}
                    pointer={pointer}
                    canMagnify={canMagnify}
                    radius={115}
                    maxScale={0.14}
                  />
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  <FisheyePhrase
                    text={stat.label}
                    pointer={pointer}
                    canMagnify={canMagnify}
                    radius={105}
                    maxScale={0.16}
                  />
                </span>
              </div>
            ))}
          </div>

          <a
            href="#about"
            className="font-mono-label inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)] transition-colors hover:text-[var(--accent-text)]"
          >
            <FisheyePhrase
              text="Scroll to explore"
              pointer={pointer}
              canMagnify={canMagnify}
              radius={100}
              maxScale={0.16}
            />
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
