"use client";

import { useTheme } from "@/components/ThemeProvider";
import DitherVeil from "@/components/DitherVeil";

/**
 * Integrates the downloaded open-in-v0 DitherVeil WebGL2 face effect:
 * - Scaled ~1.5x larger so the head & neck anchor the right side of the Hero.
 * - Uses theme-aware CSS blend mode (screen in dark, multiply in light) alongside
 *   WebGL transparency so the backdrop rectangle disappears 100% and the 2D
 *   scrolling grid-line matrix shines straight through behind & around the face.
 * - Positioned cleanly above the bottom stats strip / "Scroll to explore" cue.
 * - Preserves DitherVeil's own cursor reveal trail, rim glow, and click bursts.
 */
export function HeroAmbientShapes() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-[92px] right-[-3rem] z-[1] hidden h-[72svh] w-[min(56vw,740px)] select-none overflow-hidden md:block lg:bottom-[104px] lg:right-[-2rem] lg:h-[78svh] lg:w-[min(54vw,840px)] xl:bottom-[108px] xl:right-[-1rem] xl:h-[82svh] xl:w-[min(52vw,920px)] ${
        isLight ? "mix-blend-multiply" : "mix-blend-screen"
      }`}
    >
      <DitherVeil
        fit="contain"
        pattern="floyd"
        pixelSize={2}
        levels={2}
        palette="duotone"
        inkColor={isLight ? "#ffffff" : "#000000"}
        paperColor={isLight ? "#111110" : "#e6f5ea"}
        rimColor={isLight ? "#ffd400" : "#7ef59b"}
        rim={0.08}
        contrast={1.15}
        revealRadius={210}
        softness={0.6}
        linger={1.1}
        wander={false}
        clickBurst={true}
      />
    </div>
  );
}
