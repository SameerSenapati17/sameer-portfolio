"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Eye, GitPullRequest } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectDrawer } from "@/components/ProjectDrawer";

const FEATURED_CATEGORIES: ProjectCategory[] = [
  "All",
  "GenAI & RAG",
  "Deep Learning",
  "Voice & CV",
];

const FRAME_TINTS: Record<string, string> = {
  meetmind: "from-[#171226] via-[#12101d] to-[#0d0d13]",
  aerosense: "from-[#1d1412] via-[#151011] to-[#0d0d10]",
  caresim: "from-[#101822] via-[#0d141c] to-[#0a0d12]",
  nivara: "from-[#0f1d18] via-[#0c1613] to-[#0a0f0e]",
  newspilot: "from-[#0e1a29] via-[#0c1520] to-[#0b0e14]",
};

function FeaturedProjectRow({
  project,
  idx,
  total,
  onQuickView,
}: {
  project: ProjectItem;
  idx: number;
  total: number;
  onQuickView: (project: ProjectItem) => void;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 85%", "end 30%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const reversed = idx % 2 === 1;
  const tintClass =
    FRAME_TINTS[project.visualVariant] ??
    "from-[#141720] via-[#10131a] to-[#0b0d12]";

  const displayIdx = String(idx + 1).padStart(2, "0");
  const displayTotal = String(total).padStart(2, "0");
  const domainLabel = (project.displayUrl ?? project.slug)
    .replace(/^https?:\/\//, "")
    .replace(/^github\.com\/SameerSenapati17\/?/, "")
    .toUpperCase();

  const specs = [
    { label: "Problem", value: project.problem },
    {
      label: "My role",
      value: project.isOpenSource
        ? "Open Source Contributor"
        : "AI & Full-Stack Builder",
    },
    { label: "Approach", value: project.approach },
    { label: "Stack", value: project.stack.join(", ") },
    { label: "Highlight", value: project.highlights[0] },
  ];

  return (
    <motion.article
      ref={rowRef}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 lg:space-y-10"
    >
      {/* Top Index / Domain Row + Scroll Progress Bar */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 font-mono-label text-[11px] uppercase tracking-[0.12em]">
          <div className="flex items-center gap-3 text-[var(--ink-muted)]">
            <span className="tabular-nums text-[var(--ink)]">
              {displayIdx}{" "}
              <span className="text-[var(--ink-subtle)]">/ {displayTotal}</span>
            </span>
            <span className="text-[var(--ink-muted)]">{project.category}</span>
          </div>
          <span className="text-[var(--ink-subtle)]">
            {domainLabel || project.slug.toUpperCase()}
          </span>
        </div>

        {/* Full-width Scroll Progress Track */}
        <div className="relative h-[1.5px] w-full overflow-hidden bg-[var(--border)]">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
            className="absolute inset-0 bg-[var(--accent)]"
          />
        </div>
      </div>

      {/* Alternating Split Showcase */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Visual Preview Column (Sticky on desktop, alternates side) */}
        <div
          className={`lg:sticky lg:top-28 lg:col-span-6 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <button
            type="button"
            onClick={() => onQuickView(project)}
            aria-label={`Quick view ${project.title}`}
            className={`group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br ${tintClass} p-5 text-left transition-colors duration-300 hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:p-8 lg:p-10`}
          >
            <div className="overflow-hidden rounded-[14px] shadow-[var(--shadow-card)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
              <ProjectVisual
                variant={project.visualVariant}
                title={project.title}
              />
            </div>

            {/* Subtle Hover "VIEW" Circle */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-[var(--accent)] font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)] opacity-0 shadow-2xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
            >
              View
            </span>
          </button>
        </div>

        {/* Details Column (Alternates side) */}
        <div
          className={`flex flex-col lg:col-span-6 lg:pt-1 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <h3 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[var(--ink)]">
            {project.title}
          </h3>

          {/* Rounded Uppercase Tech Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="font-mono-label rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Lead Summary */}
          <p className="mt-7 max-w-[46ch] text-[17.5px] leading-[1.6] text-[var(--ink-muted)] sm:text-[18.5px]">
            {project.summary}
          </p>

          {/* Hairline-Divided Specification Table */}
          <dl className="mt-9 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {specs.map((row) => (
              <div
                key={row.label}
                className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <dt className="font-mono-label pt-0.5 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                  {row.label}
                </dt>
                <dd className="text-[14.5px] leading-[1.62] text-[var(--ink)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onQuickView(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-2.5 text-[13.5px] font-semibold text-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </button>

            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              Case Study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    [],
  );

  const moreProjects = useMemo(
    () => PROJECTS.filter((p) => !p.featured),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return featuredProjects;
    return featuredProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, featuredProjects]);

  const handleNextProject = () => {
    if (!drawerProject) return;
    const idx = PROJECTS.findIndex((p) => p.slug === drawerProject.slug);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setDrawerProject(next);
  };

  return (
    <>
      <section
        id="projects"
        data-band="dark"
        className="relative overflow-x-clip border-t border-[var(--border)] bg-[var(--bg)] py-20 text-[var(--ink)] sm:py-24 lg:py-28"
      >
        <div className="site-container">
          {/* Eyebrow Row */}
          <div className="mb-10 flex items-center gap-3 border-b border-[var(--border)] pb-5">
            <span className="h-[1.5px] w-7 bg-[var(--accent)]" />
            <span className="font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              PROJECTS
            </span>
            <span className="ml-auto hidden font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] sm:inline">
              04 Featured AI Systems
            </span>
          </div>

          {/* Section Heading + Animated Filter Tabs */}
          <div className="mb-16 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
                Systems worth opening.
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
                Explore architectural breakdowns via Quick View, or open each
                dedicated case study route for the full problem-to-pipeline
                narrative.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 lg:shrink-0 lg:flex-nowrap lg:justify-end"
            >
              {FEATURED_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 font-mono-label text-[11px] font-semibold uppercase tracking-[0.09em] transition-colors ${
                      active
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeProjectFilter"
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
          </div>

          {/* Editorial Split Showcase (01 MeetMind -> 02 NewsPilot -> 03 AeroSense -> 04 CareSim) */}
          <div className="space-y-24 sm:space-y-28 lg:space-y-36">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <FeaturedProjectRow
                  key={project.slug}
                  project={project}
                  idx={idx}
                  total={filteredProjects.length}
                  onQuickView={setDrawerProject}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* More Projects & Open Source Title Cards */}
      <section
        data-band="dark"
        className="relative overflow-x-clip border-b border-[var(--border)] bg-[var(--bg)] py-20 text-[var(--ink)] sm:py-24"
      >
        <div className="site-container">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
              More projects
            </h2>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.04em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
            >
              All projects
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-b from-[#0f1d18] via-[#0c1613] to-[#0a0f0e] pt-6 text-[#f4f4f0] transition-all duration-300 hover:border-[var(--accent-border)]"
              >
                <div className="px-6 sm:px-7">
                  {/* Top Pill + Circular Arrow */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-label text-[10.5px] font-medium ${
                        project.isOpenSource
                          ? "border-emerald-400/30 bg-emerald-500/12 text-emerald-300"
                          : "border-white/[0.12] bg-white/[0.05] text-[#c6d0cc]"
                      }`}
                    >
                      {project.isOpenSource && (
                        <GitPullRequest className="h-3 w-3" />
                      )}
                      {project.isOpenSource
                        ? "Open Source"
                        : project.category}
                    </span>

                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open ${project.title} details`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] text-[#c9d1ce] transition-all duration-200 group-hover:border-[#7ef59b] group-hover:text-[#7ef59b]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Title & Summary */}
                  <Link href={`/work/${project.slug}`} className="mt-7 block">
                    <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#f4f4f0] transition-colors group-hover:text-white">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.6] text-[#9eb0aa]">
                    {project.summary}
                  </p>

                  <p className="mt-5 font-mono-label truncate text-[11.5px] text-[#7c9089]">
                    {project.prBadge
                      ? `${project.prBadge} · ${project.displayUrl}`
                      : project.displayUrl}
                  </p>
                </div>

                {/* Tilted Bottom Preview */}
                <Link
                  href={`/work/${project.slug}`}
                  className="mt-8 block px-5 pb-0 pt-2 focus:outline-none"
                >
                  <div className="translate-y-4 rotate-[-2.5deg] overflow-hidden rounded-t-xl border border-b-0 border-white/[0.12] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-1 group-hover:rotate-0">
                    <ProjectVisual
                      variant={project.visualVariant}
                      title={project.title}
                    />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
        onSelectNext={handleNextProject}
      />
    </>
  );
}
