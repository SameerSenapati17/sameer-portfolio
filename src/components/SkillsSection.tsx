"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { SkillIcon } from "@/components/SkillIcon";

const TICKER_ROW_ONE = [
  "PyTorch",
  "TensorFlow",
  "LLM Integration",
  "RAG Pipelines",
  "Deep Learning",
  "Vector Databases",
  "Computer Vision",
  "Voice AI",
];

const TICKER_ROW_TWO = [
  "Python",
  "TypeScript",
  "FastAPI",
  "React",
  "Next.js",
  "PostgreSQL",
  "Redis",
  "Docker",
];

function SkillCategoryCard({
  group,
  idx,
  dimmed,
  canInteract,
  onEnter,
  onLeave,
}: {
  group: SkillGroup;
  idx: number;
  dimmed: boolean;
  canInteract: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const rawRX = useMotionValue(0);
  const rawRY = useMotionValue(0);
  const rotateX = useSpring(rawRX, { stiffness: 240, damping: 22, mass: 0.4 });
  const rotateY = useSpring(rawRY, { stiffness: 240, damping: 22, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canInteract || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = px / 100 - 0.5;
    const ny = py / 100 - 0.5;
    rawRY.set(nx * 7);
    rawRX.set(-ny * 7);

    // Cursor-following lighting gradient
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(280px circle at ${px}% ${py}%, var(--accent-glow), transparent 68%)`;
    }

    // Coordinated proximity wave across nearby skill labels
    const radius = 145;
    for (let i = 0; i < badgeRefs.current.length; i++) {
      const el = badgeRefs.current[i];
      if (!el) continue;
      const br = el.getBoundingClientRect();
      const bx = br.left + br.width / 2;
      const by = br.top + br.height / 2;
      const dist = Math.hypot(e.clientX - bx, e.clientY - by);
      if (dist < radius) {
        const t = 1 - dist / radius;
        const wave = t * t * (3 - 2 * t);
        el.style.transform = `translate3d(0, ${(-wave * 4.5).toFixed(2)}px, 0) scale(${(1 + wave * 0.065).toFixed(3)})`;
      } else {
        el.style.transform = "translate3d(0, 0, 0) scale(1)";
      }
    }
  };

  const handleLeave = () => {
    rawRX.set(0);
    rawRY.set(0);
    if (glareRef.current) glareRef.current.style.opacity = "0";
    for (let i = 0; i < badgeRefs.current.length; i++) {
      const el = badgeRefs.current[i];
      if (el) el.style.transform = "translate3d(0, 0, 0) scale(1)";
    }
    onLeave();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.55,
        delay: idx * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: "1000px" }}
      className={`transition-opacity duration-300 ${dimmed ? "opacity-65" : "opacity-100"}`}
    >
      <motion.div
        ref={cardRef}
        onPointerEnter={onEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY }}
        className="group/card relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent-border)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.16)] sm:p-7"
      >
        {/* Cursor-following surface spotlight */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />

        <div className="relative z-10 mb-5 border-b border-[var(--border)] pb-4">
          <h3 className="font-mono-label text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--ink)] transition-colors duration-200 group-hover/card:text-[var(--accent-text)]">
            {group.category}
          </h3>
          <p className="mt-1 text-[13px] text-[var(--ink-subtle)]">{group.subtitle}</p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2.5">
          {group.items.map((skill, sIdx) => (
            <span
              key={skill.name}
              ref={(el) => {
                badgeRefs.current[sIdx] = el;
              }}
              className={`group inline-flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-[13.5px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out will-change-transform ${
                skill.highlight
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--accent)]"
              }`}
            >
              <SkillIcon
                code={skill.code}
                className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                  skill.highlight
                    ? "text-[var(--accent-text)] group-hover:text-[var(--accent-ink)]"
                    : "text-[var(--ink-subtle)] group-hover:text-[var(--accent-text)]"
                }`}
              />
              <span className="tracking-[-0.005em]">{skill.name}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function TechTickerRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];
  return (
    <div className="skill-ticker-row skill-ticker-mask overflow-hidden py-1.5">
      <div
        className={`skill-ticker-track flex w-max items-center gap-6 ${
          direction === "left" ? "skill-ticker-track-left" : "skill-ticker-track-right"
        }`}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-mono-label inline-flex items-center gap-6 whitespace-nowrap text-[11.5px] uppercase tracking-[0.14em] text-[var(--ink-subtle)] transition-colors duration-200 hover:text-[var(--accent-text)]"
          >
            <span>{item}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [canInteract, setCanInteract] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanInteract(fine && !reduced);
  }, []);

  return (
    <section
      id="skills"
      data-band="light-alt"
      className="section-pad relative overflow-x-clip border-b border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      <div className="site-container relative z-10">
        <div className="eyebrow-row mb-10">
          <span className="eyebrow-dash" />
          <span className="eyebrow-text">CORE FOCUS</span>
          <span className="eyebrow-rule" />
          <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] sm:inline">
            AI · Full-Stack · Systems
          </span>
        </div>

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
            What I build with.
          </h2>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
            Technologies and capabilities I use to build intelligent applications,
            AI systems and production-ready products.
          </p>
        </div>

        {/* Restrained opposite-direction technology ticker (pauses smoothly on hover) */}
        <div className="mb-10 space-y-1 border-y border-[var(--border)] py-3">
          <TechTickerRow items={TICKER_ROW_ONE} direction="left" />
          <TechTickerRow items={TICKER_ROW_TWO} direction="right" />
        </div>

        {/* Layered Interactive 3D Category Cards with kinetic skill proximity wave */}
        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <SkillCategoryCard
              key={group.category}
              group={group}
              idx={idx}
              canInteract={canInteract}
              dimmed={activeRow !== null && activeRow !== group.category}
              onEnter={() => setActiveRow(group.category)}
              onLeave={() => setActiveRow(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
