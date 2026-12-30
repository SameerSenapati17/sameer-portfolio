"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  GitPullRequest,
  Github,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectDrawer } from "@/components/ProjectDrawer";

export function ProjectsPageContent() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openSourceProject = useMemo(
    () => PROJECTS.find((p) => p.isOpenSource),
    [],
  );

  const handleNextProject = () => {
    if (!drawerProject) return;
    const idx = PROJECTS.findIndex((p) => p.slug === drawerProject.slug);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setDrawerProject(next);
  };

  return (
    <>
      <main
        data-band="dark"
        className="relative min-h-screen overflow-x-clip bg-[var(--bg)] pb-24 pt-[calc(var(--nav-h)+3.5rem)] text-[var(--ink)] sm:pt-[calc(var(--nav-h)+4.5rem)]"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 40% at 14% 12%, var(--accent-glow), transparent 68%), radial-gradient(ellipse 44% 38% at 88% 24%, var(--accent-glow), transparent 68%)",
          }}
        />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.03]" />

        <div className="site-container relative z-10">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>

            <span className="font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              0{PROJECTS.length} Projects &amp; Contributions
            </span>
          </div>

          {/* Header & Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[var(--accent)]" />
                <span className="font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  PROJECTS
                </span>
              </div>
              <h1 className="font-display mt-5 text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
                Selected work &amp;{" "}
                <span className="text-[var(--accent-text)]">open source.</span>
              </h1>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.68] text-[var(--ink-muted)]">
                Detailed previews of applied AI systems, full-stack builds, and
                open-source engineering contributions—ordered from flagship
                systems to community work.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter all projects by category"
              className="flex flex-wrap items-center gap-1.5 lg:max-w-[34rem] lg:justify-end"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.09em] transition-colors ${
                      active
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeArchiveFilter"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Detailed Preview Grid */}
          <div className="mt-14 space-y-10 border-t border-[var(--border)] pt-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid gap-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent-border)] sm:p-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10"
                >
                  {/* Visual Preview */}
                  <button
                    type="button"
                    onClick={() => setDrawerProject(project)}
                    aria-label={`Quick view ${project.title}`}
                    className="block w-full overflow-hidden rounded-[14px] border border-[var(--border)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                      <ProjectVisual
                        variant={project.visualVariant}
                        title={project.title}
                      />
                    </div>
                  </button>

                  {/* Full Details */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono-label text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-text)]">
                        {project.isOpenSource && (
                          <GitPullRequest className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {project.index} /{" "}
                          {project.isOpenSource
                            ? "Open Source Contribution"
                            : project.category}
                        </span>
                      </span>

                      <span className="font-mono-label rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.11em] text-[var(--ink-subtle)]">
                        {project.prBadge ?? project.accentNote}
                      </span>
                    </div>

                    <h2 className="font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
                      {project.title}
                    </h2>

                    <p className="text-[16px] font-medium text-[var(--ink)]/90">
                      {project.tagline}
                    </p>

                    <p className="text-[14.5px] leading-[1.68] text-[var(--ink-muted)]">
                      {project.summary}
                    </p>

                    {/* Key Highlights */}
                    <ul className="space-y-1.5 pt-1">
                      {project.highlights.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)]"
                        >
                          <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[10.5px] text-[var(--ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setDrawerProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-[13.5px] font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Quick View
                      </button>

                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                      >
                        Full Preview
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                        >
                          <Github className="h-4 w-4" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Dedicated Open Source PR Spotlight */}
          {openSourceProject && (
            <section className="mt-20 rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#0c1a15] via-[#0b1311] to-[#0b0b0f] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="inline-flex items-center gap-2.5 font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-emerald-300">
                  <GitPullRequest className="h-4 w-4" />
                  Open Source Contribution · zaber-dev/free-ai-gateway
                </div>
                <span className="font-mono-label rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-300">
                  PR #26 · Closes Issue #19
                </span>
              </div>

              <div className="mt-7 grid gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#f4f4f0] sm:text-3xl">
                    Python SDK &amp; LangChain Integration Guide
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#b4c4be]">
                    Added a complete{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[13px] text-emerald-200">
                      examples/python-langchain/
                    </code>{" "}
                    walkthrough showing how Python engineers route requests
                    through Free-AI Gateway using the official OpenAI SDK and
                    LangChain{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[13px] text-emerald-200">
                      ChatOpenAI
                    </code>{" "}
                    with streaming and capability-based routing.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={openSourceProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-[13.5px] font-semibold text-[#06110d] transition-transform hover:-translate-y-0.5"
                    >
                      View PR #26
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={openSourceProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.15] px-5 py-2.5 text-[13.5px] font-medium text-[#e4ece9] transition-colors hover:border-emerald-400 hover:text-emerald-300"
                    >
                      <Github className="h-4 w-4" />
                      Fork Repository
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-white/[0.08] bg-black/25 p-5">
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.12em] text-emerald-300">
                      What Was Added
                    </p>
                    <ul className="mt-3 space-y-2 text-[13.5px] text-[#c7d6d0]">
                      <li>
                        • Official OpenAI Python SDK configured with{" "}
                        <code className="text-emerald-200">
                          http://localhost:3000/v1
                        </code>
                      </li>
                      <li>
                        • Capability-based routing using{" "}
                        <code className="text-emerald-200">auto:text</code> and{" "}
                        <code className="text-emerald-200">auto:reasoning</code>
                      </li>
                      <li>• LangChain ChatOpenAI chain with streaming output</li>
                      <li>
                        • Setup docs in{" "}
                        <code className="text-emerald-200">
                          examples/python-langchain/README.md
                        </code>
                        , root <code className="text-emerald-200">README.md</code>{" "}
                        &amp; <code className="text-emerald-200">LEARN.md</code>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-black/25 p-5">
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.12em] text-[#9eb0aa]">
                      Validation
                    </p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#b7c7c1]">
                      Python syntax check,{" "}
                      <code>git diff --cached --check</code>, and{" "}
                      <code>npm run build</code> passed. Local gateway startup
                      and Python client connectivity verified (HTTP 503 expected
                      without local provider keys). No secrets committed.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
        onSelectNext={handleNextProject}
      />
    </>
  );
}
