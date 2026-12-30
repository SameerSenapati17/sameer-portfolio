import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, SITE_CONFIG } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: SITE_CONFIG.fullName };

  return {
    title: `${project.title} — ${SITE_CONFIG.fullName}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Band */}
        <section
          data-band="dark"
          className="relative overflow-x-clip bg-[var(--bg)] pt-[calc(var(--nav-h)+3rem)] pb-16 text-[var(--ink)]"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 64% 48% at 50% 0%, var(--accent-glow) 0%, transparent 70%)",
            }}
          />
          <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.035]" />

          <div className="site-container relative z-10">
            <Link
              href="/projects"
              className="font-mono-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Projects
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono-label tabular-nums rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                {project.index} · {project.category}
              </span>
              <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                {project.prBadge ?? project.accentNote}
              </span>
            </div>

            <h1 className="font-display mt-5 text-[clamp(2.5rem,7vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
              {project.title}
            </h1>

            <p className="mt-4 max-w-[44ch] text-[clamp(1.15rem,2vw,1.5rem)] leading-snug text-[var(--ink-muted)]">
              {project.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  {project.isOpenSource ? "View PR" : "Live Demo"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mt-12 overflow-hidden rounded-[20px] border border-[var(--border-strong)] shadow-[var(--shadow-card)]">
              <ProjectVisual variant={project.visualVariant} title={project.title} />
            </div>
          </div>
        </section>

        {/* Editorial Case Study Body */}
        <section
          data-band="light"
          className="section-pad border-y border-[var(--border)] bg-[var(--bg-alt)] text-[var(--ink)]"
        >
          <div className="site-container space-y-14">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-7">
                <h2 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  01 · Problem Context
                </h2>
                <p className="mt-4 text-[16px] leading-[1.72] text-[var(--ink-muted)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-7">
                <h2 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  02 · Engineering Approach
                </h2>
                <p className="mt-4 text-[16px] leading-[1.72] text-[var(--ink-muted)]">
                  {project.approach}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink)]">
                System Pipeline
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.architectureSteps.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <span className="font-mono-label tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ink)] text-xs font-bold text-[var(--bg)]">
                      0{i + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-[var(--ink)]">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink)]">
                  Key Engineering Notes
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.highlights.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[var(--ink-muted)]"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 bg-[var(--accent)]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  Technology Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-[11px] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Project Band */}
            <div className="border-t border-[var(--border)] pt-10">
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-[20px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-7 text-[var(--ink)] transition-all hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[7px_7px_0_0_var(--accent-glow)] sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    Next Case Study · {nextProject.index}
                  </span>
                  <p className="font-display mt-1 text-3xl font-bold tracking-[-0.025em]">
                    {nextProject.title}
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink)] transition-transform group-hover:translate-x-1 group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)]">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
