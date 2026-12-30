"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [stuck, setStuck] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [canMagnify, setCanMagnify] = useState(false);
  const navItemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanMagnify(fine && !reduced);
  }, []);

  const handleHeaderMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnify || e.pointerType !== "mouse") return;
    const radius = 120;
    for (let i = 0; i < navItemRefs.current.length; i++) {
      const el = navItemRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < radius) {
        const t = 1 - dist / radius;
        const smooth = t * t * (3 - 2 * t);
        const scale = 1 + smooth * 0.22;
        el.style.transform = `scale(${scale.toFixed(3)}) translateY(${(-smooth * 1.5).toFixed(2)}px)`;
      } else {
        el.style.transform = "scale(1)";
      }
    }
  };

  const handleHeaderLeave = () => {
    for (let i = 0; i < navItemRefs.current.length; i++) {
      const el = navItemRefs.current[i];
      if (el) el.style.transform = "scale(1)";
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const isLight = theme === "light";

  return (
    <>
      <header
        onPointerMove={handleHeaderMove}
        onPointerLeave={handleHeaderLeave}
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] text-[var(--ink)] transition-colors duration-300 ${
          stuck
            ? "border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="site-container flex h-full items-center justify-between gap-4">
          {/* Left: Monogram logo only */}
          <Link
            href="/#top"
            aria-label={`${SITE_CONFIG.fullName} — Home`}
            className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="nav-monogram font-display flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--accent)] bg-[var(--accent)] text-sm font-bold tracking-tight text-[var(--accent-ink)] shadow-[2px_2px_0_0_var(--border-strong)] transition-transform duration-200 group-hover:-translate-y-0.5">
              {SITE_CONFIG.monogram}
            </span>
          </Link>

          {/* Right: Desktop Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-[14px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <span
                  ref={(el) => {
                    navItemRefs.current[idx] = el;
                  }}
                  className="inline-block origin-center transition-transform duration-150 ease-out will-change-transform"
                >
                  {link.label}
                </span>
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-250 group-hover:scale-x-100" />
              </Link>
            ))}

            {/* Universal Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
              className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              {isLight ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-pill-btn font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              <span
                ref={(el) => {
                  navItemRefs.current[NAV_LINKS.length] = el;
                }}
                className="inline-flex origin-center items-center gap-1.5 transition-transform duration-150 ease-out will-change-transform"
              >
                Résumé
                <ArrowDownToLine className="h-3.5 w-3.5" />
              </span>
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
              className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
            >
              {isLight ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-pill-btn font-mono-label inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ink)]"
            >
              CV
              <ArrowDownToLine className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer with explicit close (×) button */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.button
              key="drawer-scrim"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              key="drawer-panel"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[75] flex w-[min(20rem,84vw)] flex-col border-l border-[var(--border-strong)] bg-[var(--bg-alt)] p-6 text-[var(--ink)] shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
                <div className="flex items-center gap-2.5">
                  <span className="font-display flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]">
                    {SITE_CONFIG.monogram}
                  </span>
                  <span className="font-display text-sm font-semibold">
                    {SITE_CONFIG.fullName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 font-display text-2xl font-medium tracking-tight text-[var(--ink)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
                  >
                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-auto border-t border-[var(--border)] pt-5">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  {SITE_CONFIG.availability}
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-2 block text-sm font-medium text-[var(--accent-text)] underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
