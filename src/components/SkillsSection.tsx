"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SkillIcon } from "@/components/SkillIcon";

export function SkillsSection() {
  const [activeRow, setActiveRow] = useState<string | null>(null);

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

        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
            What I build with.
          </h2>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
            Technologies and capabilities I use to build intelligent applications,
            AI systems and production-ready products.
          </p>
        </div>

        {/* Grouped Horizontal Skills Matrix */}
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SKILL_GROUPS.map((group, idx) => {
            const dimmed = activeRow !== null && activeRow !== group.category;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveRow(group.category)}
                onMouseLeave={() => setActiveRow(null)}
                className={`grid gap-5 py-7 transition-opacity duration-300 md:grid-cols-[17.5rem_1fr] md:items-start md:gap-10 md:py-8 ${
                  dimmed ? "opacity-55" : "opacity-100"
                }`}
              >
                <div>
                  <h3 className="font-mono-label text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-[13px] text-[var(--ink-subtle)]">{group.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`group inline-flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-[13.5px] font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                        skill.highlight
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <SkillIcon
                        code={skill.code}
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          skill.highlight
                            ? "text-[var(--accent-text)] group-hover:text-[var(--accent-ink)]"
                            : "text-[var(--ink-subtle)] group-hover:text-[var(--accent-text)]"
                        }`}
                      />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
