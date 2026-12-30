"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectNext: () => void;
}

export function ProjectDrawer({ project, onClose, onSelectNext }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.button
            key="proj-scrim"
            type="button"
            aria-label="Close project quick view"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            key="proj-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[75] flex w-[min(42rem,100vw)] flex-col overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-alt)] text-[var(--ink)] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--nav-bg)] px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono-label tabular-nums text-[11px] font-bold text-[var(--accent-text)]">
                  {project.index}
                </span>
                <span className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {project.category} · Quick View
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project panel"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              <div>
                <h3
                  id="drawer-project-title"
                  className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-lg leading-snug text-[var(--ink-muted)]">
                  {project.tagline}
                </p>
              </div>

              <div className="overflow-hidden rounded-[16px] border border-[var(--border)]">
                <ProjectVisual variant={project.visualVariant} title={project.title} />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <h4 className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    Problem
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <h4 className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    Approach
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  System Pipeline
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.architectureSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[14px] text-[var(--ink)]"
                    >
                      <span className="font-mono-label tabular-nums text-[11px] font-bold text-[var(--accent-text)]">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--nav-bg)] px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
                >
                  Full Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onSelectNext}
                className="font-mono-label inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
