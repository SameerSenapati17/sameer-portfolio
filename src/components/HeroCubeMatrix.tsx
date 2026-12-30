"use client";

import { useEffect, useRef } from "react";

interface LinePulse {
  vertical: boolean;
  track: number;
  progress: number;
  length: number;
  speed: number;
}

/**
 * Interactive Directional Grid-Line Matrix (Canvas 2D)
 * - Clean straight rows & columns forming a crisp square architectural matrix.
 * - Continuously flows/drifts along an ambient direction vector when idle.
 * - Smoothly redirects its flow direction to follow cursor movement velocity.
 * - Subtle growing light pulses travel along rows & columns in the active direction.
 * - Zero floating cubes, zero WebGL overhead, fully theme-aware & reduced-motion safe.
 */
export function HeroCubeMatrix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cellSize = 84;
    let rafId = 0;
    let isVisible = true;
    let isDark = document.documentElement.dataset.theme !== "light";

    // Accumulated grid scroll offset
    let scrollX = 0;
    let scrollY = 0;

    // Gentle ambient idle drift direction (diagonal, slow & calm)
    const idleVX = 0.28;
    const idleVY = 0.18;

    // Active smoothed flow velocity (starts at idle drift)
    let flowVX = idleVX;
    let flowVY = idleVY;
    let targetVX = idleVX;
    let targetVY = idleVY;

    // Pointer tracking for directional vector
    let hasPointer = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let lastMoveTime = 0;

    // Subtle growing line pulses running along grid lines
    const pulses: LinePulse[] = Array.from({ length: 14 }, (_, i) => ({
      vertical: i % 2 === 0,
      track: i - 2,
      progress: (i * 0.19) % 1,
      length: 90 + (i % 4) * 45,
      speed: 0.0022 + (i % 5) * 0.0005,
    }));

    const palette = {
      dark: {
        line: "rgba(243, 245, 244, 0.068)",
        cross: "rgba(243, 245, 244, 0.11)",
        pulseStart: "rgba(126, 245, 155, 0)",
        pulseMid: "rgba(126, 245, 155, 0.34)",
        nearLine: "rgba(126, 245, 155, 0.14)",
      },
      light: {
        line: "rgba(17, 17, 16, 0.072)",
        cross: "rgba(17, 17, 16, 0.12)",
        pulseStart: "rgba(255, 212, 0, 0)",
        pulseMid: "rgba(218, 170, 0, 0.42)",
        nearLine: "rgba(218, 170, 0, 0.18)",
      },
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cellSize = width < 768 ? 68 : 88;
    };

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const colors = isDark ? palette.dark : palette.light;

      // Return gently toward ambient drift direction when cursor stops
      if (!hasPointer || timeMs - lastMoveTime > 900) {
        targetVX = idleVX;
        targetVY = idleVY;
      }

      // Smoothly interpolate flow velocity toward current target direction
      flowVX += (targetVX - flowVX) * 0.055;
      flowVY += (targetVY - flowVY) * 0.055;

      // Advance continuous grid scroll offset
      if (!reducedMotion) {
        scrollX = (scrollX + flowVX) % cellSize;
        scrollY = (scrollY + flowVY) % cellSize;
      }

      const startX = scrollX < 0 ? scrollX : scrollX - cellSize;
      const startY = scrollY < 0 ? scrollY : scrollY - cellSize;

      // Draw crisp straight vertical grid lines
      ctx.lineWidth = 1;
      for (let x = startX; x <= width + cellSize; x += cellSize) {
        const dist = hasPointer && !isCoarsePointer ? Math.abs(x - pointerX) : 9999;
        ctx.strokeStyle = dist < 130 ? colors.nearLine : colors.line;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw crisp straight horizontal grid lines
      for (let y = startY; y <= height + cellSize; y += cellSize) {
        const dist = hasPointer && !isCoarsePointer ? Math.abs(y - pointerY) : 9999;
        ctx.strokeStyle = dist < 130 ? colors.nearLine : colors.line;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Subtle crosshair intersection dots
      ctx.fillStyle = colors.cross;
      for (let x = startX; x <= width + cellSize; x += cellSize) {
        for (let y = startY; y <= height + cellSize; y += cellSize) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      // Subtle growing/traveling line segments following the active flow direction
      if (!reducedMotion) {
        const dirX = flowVX >= 0 ? 1 : -1;
        const dirY = flowVY >= 0 ? 1 : -1;
        const speedBoost = 1 + Math.min(2.4, Math.hypot(flowVX, flowVY) * 0.45);
        const colCount = Math.max(1, Math.ceil(width / cellSize));
        const rowCount = Math.max(1, Math.ceil(height / cellSize));

        ctx.lineWidth = 1.4;
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          if (p.vertical) {
            p.progress = (p.progress + p.speed * speedBoost) % 1;
            const colIdx = ((p.track % colCount) + colCount) % colCount;
            const x = startX + colIdx * cellSize;
            const head = dirY > 0 ? p.progress * (height + p.length) - p.length : height - (p.progress * (height + p.length) - p.length);
            const tail = head - dirY * p.length;
            const grad = ctx.createLinearGradient(x, tail, x, head);
            grad.addColorStop(0, colors.pulseStart);
            grad.addColorStop(1, colors.pulseMid);
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(x, tail);
            ctx.lineTo(x, head);
            ctx.stroke();
          } else {
            p.progress = (p.progress + p.speed * speedBoost) % 1;
            const rowIdx = ((p.track % rowCount) + rowCount) % rowCount;
            const y = startY + rowIdx * cellSize;
            const head = dirX > 0 ? p.progress * (width + p.length) - p.length : width - (p.progress * (width + p.length) - p.length);
            const tail = head - dirX * p.length;
            const grad = ctx.createLinearGradient(tail, y, head, y);
            grad.addColorStop(0, colors.pulseStart);
            grad.addColorStop(1, colors.pulseMid);
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(tail, y);
            ctx.lineTo(head, y);
            ctx.stroke();
          }
        }
      }
    };

    const tick = (timeMs: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      renderFrame(timeMs);
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
        hasPointer = false;
        return;
      }

      if (hasPointer) {
        const dx = x - lastPointerX;
        const dy = y - lastPointerY;
        const mag = Math.hypot(dx, dy);
        if (mag > 1.2) {
          // Follow exact cursor direction with smooth clamped speed
          const speed = Math.min(3.4, Math.max(0.75, mag * 0.18));
          targetVX = (dx / mag) * speed;
          targetVY = (dy / mag) * speed;
          lastMoveTime = performance.now();
        }
      } else {
        lastMoveTime = performance.now();
      }

      lastPointerX = x;
      lastPointerY = y;
      pointerX = x;
      pointerY = y;
      hasPointer = true;
    };

    const onPointerLeave = () => {
      hasPointer = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme !== "light";
      if (reducedMotion) renderFrame(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 },
    );
    if (canvas.parentElement) visibilityObserver.observe(canvas.parentElement);

    resize();
    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      themeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
