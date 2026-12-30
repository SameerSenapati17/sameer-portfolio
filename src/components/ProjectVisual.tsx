import {
  Activity,
  AudioLines,
  Camera,
  FileSearch,
  GitPullRequest,
  HeartPulse,
  Mic,
  Newspaper,
  Play,
  Sparkles,
  Terminal,
  Wind,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  variant: ProjectItem["visualVariant"];
  title: string;
}

export function ProjectVisual({ variant, title }: ProjectVisualProps) {
  if (variant === "aerosense") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#0d1117] p-5 text-[#eef1f5] sm:p-6"
      >
        {/* Subtle atmosphere */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 80% 15%, rgba(255,90,54,0.22), transparent 65%), radial-gradient(ellipse 65% 55% at 15% 85%, rgba(56,189,248,0.16), transparent 65%)",
          }}
        />
        <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-45" />

        {/* Header chrome */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5a36]/20 text-[#ff5a36]">
              <Wind className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#b7c0cc]">
              AeroSense · Multimodal Fusion
            </span>
          </div>
          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Forecast Stream
          </span>
        </div>

        {/* Conceptual multimodal chart */}
        <div className="relative z-10 my-auto pt-4">
          <svg viewBox="0 0 420 128" className="h-auto w-full overflow-visible">
            <defs>
              <linearGradient id="aeroGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff5a36" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ff5a36" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Horizontal grid */}
            {[20, 52, 84, 116].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="420"
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 4"
              />
            ))}
            {/* Secondary context signal */}
            <path
              d="M0,96 C52,92 84,66 140,74 C196,82 230,42 292,50 C340,56 378,34 420,40"
              fill="none"
              stroke="rgba(56,189,248,0.65)"
              strokeWidth="2"
            />
            {/* Primary forecast curve */}
            <path
              d="M0,88 C55,68 95,92 150,58 C205,24 252,66 310,36 C355,14 388,28 420,22 L420,124 L0,124 Z"
              fill="url(#aeroGrad)"
            />
            <path
              d="M0,88 C55,68 95,92 150,58 C205,24 252,66 310,36 C355,14 388,28 420,22"
              fill="none"
              stroke="#ff5a36"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="310" cy="36" r="5" fill="#0d1117" stroke="#ff5a36" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Footer tags */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#98a2b3]">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-[#ff5a36]" />
            Temporal + Spatial Context
          </span>
          <span>Deep Learning Pipeline</span>
        </div>
      </div>
    );
  }

  if (variant === "meetmind") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#121116] p-5 text-[#f4f4f0] sm:p-6"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 18% 20%, rgba(255,90,54,0.2), transparent 68%), radial-gradient(ellipse 55% 50% at 88% 82%, rgba(139,124,255,0.18), transparent 68%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5a36]/20 text-[#ff5a36]">
              <FileSearch className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#c7c3d1]">
              MeetMind · Video RAG Index
            </span>
          </div>
          <span className="font-mono-label rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#d5d2df]">
            Grounded Q&A
          </span>
        </div>

        {/* Split video -> chunks -> summary layout */}
        <div className="relative z-10 my-auto grid grid-cols-[1fr_1.15fr] gap-3.5 pt-4">
          {/* Mock Video Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1b1922]/90 p-3">
            <div className="flex aspect-[16/10] items-center justify-center rounded-lg bg-gradient-to-br from-[#2a2636] to-[#17151f]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ff5a36]/60 bg-[#ff5a36]/20 text-[#ff5a36]">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-2 w-4/5 rounded-full bg-white/20" />
              <div className="h-2 w-1/2 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Grounded Summary / Retrieval Snippets */}
          <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#17161e]/95 p-3">
            {[
              { time: "04:12", label: "Core Concept Chunk", accent: true },
              { time: "11:48", label: "Architecture Walkthrough", accent: false },
              { time: "19:05", label: "Key Action Takeaways", accent: false },
            ].map((row) => (
              <div
                key={row.time}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 ${
                  row.accent
                    ? "border-[#ff5a36]/50 bg-[#ff5a36]/12"
                    : "border-white/8 bg-white/[0.03]"
                }`}
              >
                <span className="font-mono-label tabular-nums text-[9.5px] font-semibold text-[#ff5a36]">
                  {row.time}
                </span>
                <span className="truncate text-[11px] font-medium text-[#e4e2ec]">
                  {row.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#a5a0b3]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-[#ff5a36]" />
            Transcript → Embeddings → Summary
          </span>
          <span>YouTube & Video</span>
        </div>
      </div>
    );
  }

  if (variant === "caresim") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#0b0e12] p-5 text-[#f4f4f0] sm:p-6"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255,90,54,0.22) 0%, rgba(11,14,18,0) 60%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5a36]/20 text-[#ff5a36]">
              <AudioLines className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#c3cad4]">
              CareSim · Voice Simulation Loop
            </span>
          </div>
          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[#ff5a36]/40 bg-[#ff5a36]/12 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#ff9178]">
            <Mic className="h-2.5 w-2.5" />
            Dialogue Mode
          </span>
        </div>

        {/* Centered Acoustic Waveform */}
        <div className="relative z-10 my-auto flex flex-col items-center gap-4 pt-3">
          <div className="flex h-16 items-center gap-1.5">
            {[24, 42, 68, 36, 86, 56, 98, 48, 76, 38, 92, 62, 44, 72, 32, 54, 26].map(
              (h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`w-1.5 rounded-full transition-transform duration-300 group-hover:scale-y-110 ${
                    idx % 3 === 0 ? "bg-[#ff5a36]" : "bg-[#f4f4f0]/65"
                  }`}
                />
              ),
            )}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[11px] text-[#cfd5de]">
            <span>STT</span>
            <span className="text-[#ff5a36]">→</span>
            <span>Persona Agent</span>
            <span className="text-[#ff5a36]">→</span>
            <span>Voice Synthesis</span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#9aa3b2]">
          <span>Conversational Turn-Taking</span>
          <span>Transcript Review</span>
        </div>
      </div>
    );
  }

  if (variant === "newspilot") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#0f1318] p-5 text-[#f4f4f0] sm:p-6"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 84% 18%, rgba(255,90,54,0.2), transparent 66%), radial-gradient(ellipse 60% 50% at 15% 85%, rgba(56,189,248,0.14), transparent 68%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5a36]/20 text-[#ff5a36]">
              <Newspaper className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#c3cad4]">
              NewsPilot · AI Digest Feed
            </span>
          </div>
          <span className="font-mono-label rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#d5dce6]">
            Auto-Briefing
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-2.5 pt-4">
          {[
            { tag: "AI", title: "Multimodal model updates condensed", active: true },
            { tag: "TECH", title: "Top engineering headlines synthesized", active: false },
            { tag: "SYS", title: "Daily key takeaways ranked by topic", active: false },
          ].map((item) => (
            <div
              key={item.tag}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                item.active
                  ? "border-[#ff5a36]/45 bg-[#ff5a36]/12"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-label rounded bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-[#ff5a36]">
                  {item.tag}
                </span>
                <span className="truncate text-[12px] font-medium text-[#eceef2]">
                  {item.title}
                </span>
              </div>
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#ff5a36]/80" />
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#9aa3b2]">
          <span>Python Automation</span>
          <span>Topic Synthesis</span>
        </div>
      </div>
    );
  }

  if (variant === "bloodbond") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#140e10] p-5 text-[#f4f4f0] sm:p-6"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 22% 20%, rgba(239,68,68,0.22), transparent 65%), radial-gradient(ellipse 55% 50% at 82% 82%, rgba(255,90,54,0.12), transparent 65%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500/20 text-red-400">
              <HeartPulse className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#d4c7c9]">
              BloodBond · Donor Network
            </span>
          </div>
          <span className="font-mono-label rounded-full border border-red-400/30 bg-red-500/10 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-red-300">
            Full Stack
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-4 gap-2.5 pt-4">
          {["O+", "A+", "B+", "AB-"].map((group, idx) => (
            <div
              key={group}
              className={`flex flex-col items-center justify-center rounded-xl border py-3.5 ${
                idx === 0
                  ? "border-red-400/50 bg-red-500/15"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <span className="font-display text-lg font-bold text-[#f4f4f0]">
                {group}
              </span>
              <span className="mt-0.5 font-mono-label text-[9px] uppercase tracking-[0.1em] text-[#b4a6a9]">
                Match
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#b4a6a9]">
          <span>Donor Coordination</span>
          <span>Urgent Requests</span>
        </div>
      </div>
    );
  }

  if (variant === "gateway") {
    return (
      <div
        aria-label={`${title} conceptual interface preview`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#0b1512] p-5 text-[#f4f4f0] sm:p-6"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 80% 18%, rgba(52,211,153,0.18), transparent 65%), radial-gradient(ellipse 60% 50% at 18% 82%, rgba(255,90,54,0.12), transparent 68%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
              <GitPullRequest className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#b8ccc4]">
              free-ai-gateway · PR #26
            </span>
          </div>
          <span className="font-mono-label rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-emerald-300">
            Open Source
          </span>
        </div>

        <div className="relative z-10 my-auto rounded-xl border border-white/10 bg-[#080f0d]/95 p-3.5 font-mono-label text-[10.5px] leading-[1.65] text-[#c7d9d1]">
          <div className="mb-2 flex items-center gap-1.5 text-[9.5px] text-emerald-400">
            <Terminal className="h-3 w-3" />
            <span>examples/python-langchain/main.py</span>
          </div>
          <p>
            <span className="text-[#ff8a6b]">client</span> = OpenAI(base_url=
            <span className="text-emerald-300">&quot;localhost:3000/v1&quot;</span>)
          </p>
          <p>
            <span className="text-[#ff8a6b]">model</span> ={" "}
            <span className="text-emerald-300">&quot;auto:reasoning&quot;</span>{" "}
            <span className="text-[#6f857b]"># streaming</span>
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#95aca2]">
          <span>OpenAI SDK · LangChain</span>
          <span>Closes Issue #19</span>
        </div>
      </div>
    );
  }

  // Nivara AI
  return (
    <div
      aria-label={`${title} conceptual interface preview`}
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#141413] p-5 text-[#f6f3ec] sm:p-6"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 78% 82%, rgba(255,90,54,0.2), transparent 65%), radial-gradient(ellipse 55% 45% at 15% 15%, rgba(246,243,236,0.08), transparent 65%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5a36]/20 text-[#ff5a36]">
            <Camera className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#ccc8be]">
            Nivara · Vision Triage Board
          </span>
        </div>
        <span className="font-mono-label rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[9.5px] uppercase tracking-[0.12em] text-[#e0dcd2]">
          Auto-Classified
        </span>
      </div>

      {/* Vision Bounding Frame + Queue Chips */}
      <div className="relative z-10 my-auto grid grid-cols-[1.05fr_0.95fr] gap-3.5 pt-4">
        <div className="relative flex flex-col items-center justify-center rounded-xl border border-dashed border-[#ff5a36]/60 bg-[#1e1e1c] p-4">
          <div className="relative flex h-20 w-full items-center justify-center rounded-lg border border-white/10 bg-[#262623]">
            <span className="absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-[#ff5a36]" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 border-r-2 border-t-2 border-[#ff5a36]" />
            <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#ff5a36]" />
            <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#ff5a36]" />
            <span className="font-mono-label rounded bg-[#ff5a36] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#09090b]">
              Issue Tag
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2">
          {[
            { label: "01 · Ingest Photo", state: "Done" },
            { label: "02 · CV Classify", state: "Routed" },
            { label: "03 · Track Queue", state: "Active" },
          ].map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5"
            >
              <span className="text-[11px] font-medium text-[#e9e6de]">{step.label}</span>
              <span className="font-mono-label text-[9px] uppercase tracking-[0.1em] text-[#ff5a36]">
                {step.state}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-label text-[10px] uppercase tracking-[0.11em] text-[#a6a298]">
        <span>Image Classification</span>
        <span>Ticket Management</span>
      </div>
    </div>
  );
}
