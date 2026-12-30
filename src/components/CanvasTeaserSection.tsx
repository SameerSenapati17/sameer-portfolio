"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CanvasTeaserSection() {
  return (
    <section
      id="desk"
      data-band="dark"
      className="relative overflow-x-clip bg-[var(--bg)] py-12 text-[var(--ink)] sm:py-16"
    >
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-dashed border-[var(--accent-border)] bg-[var(--surface)] px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center">
          {/* Left Copy */}
          <div className="max-w-xl">
            <h2 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[1.4rem]">
              Oh, and this page is the boring half.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[var(--ink-muted)]">
              The main portfolio is finished. The other half is an interactive
              desktop canvas — draggable cards, a working terminal, a quick
              snake game, and theme controls.
            </p>
          </div>

          {/* Right CTA */}
          <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-center">
            <Link
              href="/canvas"
              className="canvas-cta-btn group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-3.5 text-[14.5px] font-bold text-[var(--accent-ink)] shadow-[0_6px_0_0_var(--accent-glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              <span>Open the canvas</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <span className="font-mono-label text-[11px] tracking-[0.02em] text-[var(--ink-subtle)]">
              Best on desktop · drag cards &amp; pan the grid
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
