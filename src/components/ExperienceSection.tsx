"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";

export function ExperienceSection() {
  const [activeId, setActiveId] = useState(EXPERIENCE_ITEMS[0]?.id ?? "");

  // Smooth scroll-spy tracking which experience card is in focus
  useEffect(() => {
    const cards = EXPERIENCE_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (!cards.length) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const focusLine = window.innerHeight * 0.44;
      let nextId = cards[0].id;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        // If focus line lies inside the card, prefer it immediately
        if (rect.top <= focusLine && rect.bottom >= focusLine) {
          nextId = card.id;
          bestDistance = 0;
          break;
        }
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focusLine);
        if (dist < bestDistance) {
          bestDistance = dist;
          nextId = card.id;
        }
      }

      // If near the bottom of the page, highlight the final card
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        nextId = cards[cards.length - 1].id;
      }

      setActiveId((prev) => (prev === nextId ? prev : nextId));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      data-band="dark"
      className="section-pad relative overflow-x-clip bg-[var(--bg-alt)] text-[var(--ink)]"
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 42% at 86% 24%, var(--accent-glow) 0%, transparent 72%)",
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.03]" />

      <div className="site-container relative z-10">
        <div className="eyebrow-row mb-12">
          <span className="eyebrow-dash" />
          <span className="eyebrow-text">EXPERIENCE</span>
          <span className="eyebrow-rule" />
          <span className="font-mono-label hidden text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] sm:inline">
            Scroll-Synced Timeline
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.62fr] lg:gap-16">
          {/* Sticky Left Role Index */}
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.75rem)] lg:self-start">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Where I’ve built.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
              Current internship experience and standout hackathon work building applied AI
              and full-stack products.
            </p>

            {/* Desktop Scroll-Spy Index List */}
            <nav aria-label="Experience timeline" className="mt-8 hidden space-y-2 lg:block">
              {EXPERIENCE_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`flex items-start gap-3.5 rounded-xl border px-3.5 py-3 transition-all duration-250 ${
                      isActive
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)]"
                        : "border-transparent bg-transparent text-[var(--ink-subtle)] hover:border-[var(--border)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border transition-all duration-250 ${
                        isActive
                          ? "scale-125 border-[var(--accent)] bg-[var(--accent)]"
                          : "border-[var(--border-strong)] bg-transparent"
                      }`}
                    />
                    <span className="flex flex-col">
                      <span className="text-[14px] font-semibold leading-snug">
                        {item.organization}
                      </span>
                      <span className="font-mono-label mt-0.5 text-[10px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                        {item.period}
                      </span>
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Stacked Timeline Cards */}
          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <motion.article
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`scroll-mt-28 rounded-[18px] border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-[var(--accent-border)] bg-[var(--surface)] shadow-[5px_5px_0_0_var(--accent-glow)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                    <span className="font-mono-label tabular-nums text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                      {item.period}
                    </span>
                    <span className="font-mono-label rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 text-[10px] uppercase tracking-[0.11em] text-[var(--ink-muted)]">
                      {item.type}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                        {item.role}
                      </h3>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[var(--ink-muted)]">
                      {item.organization === "Reducate.ai" ? (
                        <span className="font-display inline-flex items-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[13px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                          Reducate.ai
                        </span>
                      ) : (
                        <span className="font-medium text-[var(--ink)]">{item.organization}</span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-subtle)]">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.68] text-[var(--ink-muted)]">{item.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[var(--ink)]/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[10.5px] tracking-[0.06em] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
