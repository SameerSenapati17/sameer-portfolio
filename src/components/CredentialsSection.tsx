"use client";

import { motion } from "framer-motion";
import { CREDENTIALS } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      data-band="dark-alt"
      className="section-pad relative overflow-x-clip border-b border-[var(--border)] bg-[var(--bg-alt)] text-[var(--ink)]"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.03]" />

      <div className="site-container relative z-10">
        <div className="eyebrow-row mb-10">
          <span className="eyebrow-dash" />
          <span className="eyebrow-text">CREDENTIALS</span>
          <span className="eyebrow-rule" />
          <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] sm:inline">
            Education · Recognition · Certifications
          </span>
        </div>

        <h2 className="font-display mb-12 text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
          The foundation underneath.
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {CREDENTIALS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.58,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-250 hover:border-[var(--accent-border)] sm:p-7"
            >
              <span className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                {card.eyebrow}
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                {card.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-[var(--ink-subtle)]">{card.subtitle}</p>

              <div className="mt-6 flex-1 space-y-5 border-t border-[var(--border)] pt-5">
                {card.items.map((item) => (
                  <div key={item.heading}>
                    <h4 className="text-[14.5px] font-semibold leading-snug text-[var(--ink)]">
                      {item.heading}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                      {item.detail}
                    </p>
                    {item.meta && (
                      <p className="font-mono-label mt-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                        {item.meta}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
