"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-enabled");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let isHoveringInteractive = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = "1";
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select, [data-cursor="expand"]'),
      );
      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        if (ringRef.current) {
          ringRef.current.dataset.active = interactive ? "true" : "false";
        }
        if (dotRef.current) {
          dotRef.current.dataset.active = interactive ? "true" : "false";
        }
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const onEnter = () => {
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        if (mouseX > -50) ringRef.current.style.opacity = "1";
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-[var(--accent)] opacity-0 transition-[width,height,opacity,background-color] duration-200 data-[active=true]:h-1.5 data-[active=true]:w-1.5"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed left-0 top-0 z-[99] h-7 w-7 rounded-full border border-[var(--accent)]/75 bg-[var(--accent)]/5 opacity-0 transition-[width,height,opacity,background-color,border-color] duration-200 data-[active=true]:h-11 data-[active=true]:w-11 data-[active=true]:border-[var(--accent)] data-[active=true]:bg-[var(--accent)]/12"
      />
    </>
  );
}
