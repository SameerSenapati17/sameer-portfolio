"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const INQUIRY_TOPICS = [
  "AI/ML Internship",
  "Research Collaboration",
  "Full-Stack AI Project",
  "General Inquiry",
];

export function ContactPageContent() {
  const [localTime, setLocalTime] = useState("--:--");
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("--:--");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Message from ${name || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main
      data-band="dark"
      className="relative min-h-screen overflow-x-clip bg-[var(--bg)] pb-20 pt-[calc(var(--nav-h)+3.5rem)] text-[var(--ink)] sm:pt-[calc(var(--nav-h)+4.5rem)]"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 42% at 15% 18%, var(--accent-glow), transparent 68%), radial-gradient(ellipse 42% 40% at 88% 36%, var(--accent-glow), transparent 68%)",
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.03]" />

      <div className="site-container relative z-10">
        {/* Back link & availability row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>

          <p className="font-mono-label inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            {SITE_CONFIG.availability}
          </p>
        </div>

        {/* Hero Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 lg:mt-16"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[var(--accent)]" />
            <span className="font-mono-label text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              CONTACT
            </span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,6.4vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
            Let’s build something{" "}
            <span className="text-[var(--accent-text)]">intelligent.</span>
          </h1>

          <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.68] text-[var(--ink-muted)] sm:text-[17px]">
            Interested in AI/ML internships, research collaborations, or
            full-stack generative AI products? Send a message below or reach out
            directly by email or social links.
          </p>
        </motion.div>

        {/* Main 2-Column Horizontal Grid */}
        <div className="mt-14 grid gap-12 border-t border-[var(--border)] pt-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-10 lg:col-span-5"
          >
            {/* Direct Email Block */}
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                Direct Email
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-display inline-flex items-center gap-2.5 border-b border-[var(--accent)] pb-1 text-[clamp(1.1rem,2.1vw,1.5rem)] font-semibold tracking-[-0.02em] text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-text)]" />
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Base & Time */}
            <div className="grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-8">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  Based in
                </p>
                <p className="mt-2 text-[15px] font-medium text-[var(--ink)]">
                  {SITE_CONFIG.location}
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-subtle)]">
                  {SITE_CONFIG.institution}
                </p>
              </div>

              <div>
                <p className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  Local time
                </p>
                <p className="mt-2 font-mono-label text-[15px] tabular-nums text-[var(--ink)]">
                  {localTime}{" "}
                  <span className="text-[12.5px] text-[var(--ink-subtle)]">GMT+5:30</span>
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-subtle)]">
                  Replies within 24h
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t border-[var(--border)] pt-8">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                Connect Elsewhere
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  X
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {SITE_CONFIG.resumeUrl ? (
                  <a
                    href={SITE_CONFIG.resumeUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)] bg-[var(--accent)] px-4 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
                  >
                    Résumé
                    <ArrowDownToLine className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Résumé PDF coming soon"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium text-[var(--ink-subtle)] opacity-75"
                  >
                    Résumé (Soon)
                    <ArrowDownToLine className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10"
            >
              <h2 className="font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Start a conversation
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--ink-muted)]">
                Share a bit about what you’re building or looking for. This
                opens your email client pre-filled with your note.
              </p>

              {/* Topic selector */}
              <div className="mt-7">
                <span className="font-mono-label block text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  What is this about?
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                            : "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email row */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label block text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label block text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-label block text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your role, project idea, timeline, or how we could collaborate..."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {/* Submit */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-[14px] font-semibold text-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  Send message
                  <ArrowRight className="h-4 w-4" />
                </button>

                {submitted && (
                  <p className="font-mono-label text-[11.5px] text-[var(--accent-text)]">
                    Opening your email draft...
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
