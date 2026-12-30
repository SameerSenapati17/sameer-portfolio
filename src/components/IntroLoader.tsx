"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INTRO_GREETINGS } from "@/data/portfolio";

const SESSION_KEY = "ss_portfolio_intro_seen_v1";

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setExiting(true);
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Check reduced motion or already seen this session
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      setVisible(false);
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [finish, onComplete]);

  useEffect(() => {
    if (!visible || exiting) return;

    const current = INTRO_GREETINGS[index];
    if (!current) {
      finish();
      return;
    }

    const timer = window.setTimeout(() => {
      if (index < INTRO_GREETINGS.length - 1) {
        setIndex((i) => i + 1);
      } else {
        finish();
      }
    }, current.holdMs);

    return () => window.clearTimeout(timer);
  }, [index, visible, exiting, finish]);

  const currentGreeting = INTRO_GREETINGS[index] ?? INTRO_GREETINGS[0];

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
      }}
    >
      {visible && (
        <motion.div
          key="intro-curtain"
          aria-hidden="true"
          onClick={finish}
          initial={{ y: "0%" }}
          exit={{
            y: "-108%",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[80] flex cursor-pointer select-none flex-col items-center justify-center bg-[#060607]"
          style={{
            background:
              "linear-gradient(180deg, #050506 0%, #0d0d0f 52%, #060607 100%)",
          }}
        >
          {/* Subtle neutral monochrome gradient glow & grain */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.07) 0%, rgba(24,24,28,0.28) 38%, rgba(6,6,7,0) 68%)",
            }}
          />
          <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.04]" />

          {/* Greeting display — one word at a time */}
          <div className="relative z-10 flex min-h-[6.5rem] items-center justify-center px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentGreeting.lang}-${index}`}
                dir={currentGreeting.dir ?? "ltr"}
                lang={currentGreeting.lang}
                initial={{ opacity: 0, y: 18, filter: "blur(3px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: -14,
                  filter: "blur(2px)",
                  transition: { duration: 0.13, ease: "easeIn" },
                }}
                className="flex items-center gap-3.5 sm:gap-4"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e4e4e7] shadow-[0_0_16px_rgba(255,255,255,0.24)]" />
                <span className="font-display text-[clamp(2.4rem,7vw,5.4rem)] font-medium leading-none tracking-[-0.03em] text-[#f5f5f5]">
                  {currentGreeting.text}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quiet skip cue at bottom */}
          <div className="font-mono-label pointer-events-none absolute bottom-8 text-[11px] uppercase tracking-[0.18em] text-[#7e7e8a]">
            Tap anywhere to skip
          </div>

          {/* Curved theater curtain bottom edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-[calc(100%-1px)] h-[9vh] w-full fill-[#060607]"
          >
            <path d="M0,0 L1440,0 L1440,20 Q720,120 0,20 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
