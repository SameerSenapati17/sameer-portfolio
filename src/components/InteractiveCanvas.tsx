"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Gamepad2,
  GitPullRequest,
  Layers,
  Mail,
  Minus,
  Moon,
  Plus,
  Terminal,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PROJECTS, SITE_CONFIG, SKILL_GROUPS } from "@/data/portfolio";

type CardId = "about" | "work" | "terminal" | "snake" | "skills" | "contact";

interface CardMeta {
  id: CardId;
  label: string;
  headerBg: string;
  dockBg: string;
  defaultPos: { x: number; y: number };
  defaultTilt: number;
  width: number;
  defaultOpen: boolean;
}

const CARD_CONFIG: Record<CardId, CardMeta> = {
  about: {
    id: "about",
    label: "About",
    headerBg: "#ffd83b",
    dockBg: "#ffd83b",
    defaultPos: { x: -680, y: -395 },
    defaultTilt: -1,
    width: 350,
    defaultOpen: true,
  },
  work: {
    id: "work",
    label: "Work",
    headerBg: "#b9f6ca",
    dockBg: "#b9f6ca",
    defaultPos: { x: 330, y: -395 },
    defaultTilt: 1,
    width: 380,
    defaultOpen: true,
  },
  skills: {
    id: "skills",
    label: "Stack",
    headerBg: "#bae6fd",
    dockBg: "#bae6fd",
    defaultPos: { x: -680, y: 15 },
    defaultTilt: 0.5,
    width: 350,
    defaultOpen: false,
  },
  contact: {
    id: "contact",
    label: "Contact",
    headerBg: "#fbcfe8",
    dockBg: "#fbcfe8",
    defaultPos: { x: 330, y: 15 },
    defaultTilt: -0.5,
    width: 340,
    defaultOpen: false,
  },
  terminal: {
    id: "terminal",
    label: "Terminal",
    headerBg: "#ddd6fe",
    dockBg: "#ddd6fe",
    defaultPos: { x: -220, y: 270 },
    defaultTilt: 0,
    width: 440,
    defaultOpen: false,
  },
  snake: {
    id: "snake",
    label: "Snake",
    headerBg: "#fed7aa",
    dockBg: "#fed7aa",
    defaultPos: { x: -145, y: -595 },
    defaultTilt: 0,
    width: 290,
    defaultOpen: false,
  },
};

const CARD_ORDER: CardId[] = [
  "about",
  "work",
  "skills",
  "contact",
  "terminal",
  "snake",
];

const THEMES = [
  { id: "midnight", label: "Midnight", bg: "#13141c", grid: "rgba(255,255,255,0.055)", badge: "#f4b961" },
  { id: "obsidian", label: "Obsidian", bg: "#09090b", grid: "rgba(255,90,54,0.08)", badge: "#ff5a36" },
  { id: "forest", label: "Forest", bg: "#0d1614", grid: "rgba(110,231,183,0.075)", badge: "#6ee7b7" },
  { id: "slate", label: "Slate", bg: "#101624", grid: "rgba(147,197,253,0.075)", badge: "#93c5fd" },
];

const TOUR_STEPS = [
  {
    title: "This is a desk, not a page",
    body: "Drag the background to move around. Nothing scrolls here — everything is just somewhere.",
  },
  {
    title: "Toss cards around",
    body: "Grab any colored title bar to move or bring a card forward. Hit × to tuck it back into the dock.",
  },
  {
    title: "Play & explore",
    body: "Open Terminal or Snake from the dock below, or click any project inside Work to inspect its case study.",
  },
  {
    title: "Make it yours",
    body: "Use Random, Arrange, Theme, or the zoom pill in the corner. Double-click empty grid to re-center.",
  },
];

const GRID_SIZE = 13;
type Point = { x: number; y: number };

function randomFood(snake: Point[]): Point {
  while (true) {
    const pt = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some((s) => s.x === pt.x && s.y === pt.y)) return pt;
  }
}

export function InteractiveCanvas() {
  const [theme, setTheme] = useState(THEMES[0]);
  const [soundOn, setSoundOn] = useState(true);
  const [openMenu, setOpenMenu] = useState<"goto" | "theme" | null>(null);
  const [tourStep, setTourStep] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(0.84);
  const [localTime, setLocalTime] = useState("--:--");

  const [openCards, setOpenCards] = useState<Record<CardId, boolean>>({
    about: true,
    work: true,
    skills: false,
    contact: false,
    terminal: false,
    snake: false,
  });

  const [positions, setPositions] = useState<
    Record<CardId, { x: number; y: number }>
  >({
    about: CARD_CONFIG.about.defaultPos,
    work: CARD_CONFIG.work.defaultPos,
    skills: CARD_CONFIG.skills.defaultPos,
    contact: CARD_CONFIG.contact.defaultPos,
    terminal: CARD_CONFIG.terminal.defaultPos,
    snake: CARD_CONFIG.snake.defaultPos,
  });

  const [tilts, setTilts] = useState<Record<CardId, number>>({
    about: CARD_CONFIG.about.defaultTilt,
    work: CARD_CONFIG.work.defaultTilt,
    skills: CARD_CONFIG.skills.defaultTilt,
    contact: CARD_CONFIG.contact.defaultTilt,
    terminal: CARD_CONFIG.terminal.defaultTilt,
    snake: CARD_CONFIG.snake.defaultTilt,
  });

  const [zOrder, setZOrder] = useState<CardId[]>([
    "about",
    "work",
    "skills",
    "contact",
    "terminal",
    "snake",
  ]);

  // Terminal state
  const [termInput, setTermInput] = useState("");
  const [termLines, setTermLines] = useState<string[]>([
    "sameer@desk:~$ welcome",
    'Try: help, whoami, projects, skills, open snake, random, arrange, clear',
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  // Snake state
  const [snake, setSnake] = useState<Point[]>([
    { x: 6, y: 6 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
  ]);
  const [food, setFood] = useState<Point>({ x: 9, y: 6 });
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const [snakeRunning, setSnakeRunning] = useState(false);
  const [snakeOver, setSnakeOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Drag refs
  const dragRef = useRef<{
    type: "pan" | "card";
    cardId?: CardId;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  // Tactile Web Audio click
  const playClick = useCallback(
    (freq = 520, dur = 0.04) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch {
        // Ignore audio errors on restricted browsers
      }
    },
    [soundOn],
  );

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

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [termLines]);

  const bringToFront = useCallback((id: CardId) => {
    setZOrder((prev) => [...prev.filter((item) => item !== id), id]);
  }, []);

  const openAndFocus = useCallback(
    (id: CardId) => {
      playClick(600);
      setOpenCards((prev) => ({ ...prev, [id]: true }));
      bringToFront(id);
      setOpenMenu(null);
    },
    [bringToFront, playClick],
  );

  const toggleCard = (id: CardId) => {
    playClick(openCards[id] ? 420 : 640);
    if (openCards[id]) {
      bringToFront(id);
    } else {
      setOpenCards((prev) => ({ ...prev, [id]: true }));
      bringToFront(id);
    }
  };

  const closeCard = (id: CardId) => {
    playClick(340);
    setOpenCards((prev) => ({ ...prev, [id]: false }));
  };

  const fitAll = () => {
    playClick(500);
    setPan({ x: 0, y: 0 });
    setZoom(0.84);
    setOpenMenu(null);
  };

  const minimiseAll = () => {
    playClick(320);
    setOpenCards({
      about: false,
      work: false,
      skills: false,
      contact: false,
      terminal: false,
      snake: false,
    });
    setOpenMenu(null);
  };

  const arrangeCards = () => {
    playClick(580);
    setPan({ x: 0, y: 10 });
    setZoom(0.64);
    setPositions({
      about: { x: -680, y: -395 },
      work: { x: 330, y: -395 },
      skills: { x: -680, y: 15 },
      contact: { x: 330, y: 15 },
      terminal: { x: -220, y: 270 },
      snake: { x: -145, y: -595 },
    });
    setTilts({
      about: 0,
      work: 0,
      skills: 0,
      contact: 0,
      terminal: 0,
      snake: 0,
    });
    setOpenMenu(null);
  };

  const randomizeCards = () => {
    playClick(720);
    setOpenCards({
      about: true,
      work: true,
      skills: true,
      contact: true,
      terminal: true,
      snake: true,
    });
    setPan({ x: 0, y: 10 });
    setZoom(0.64);
    setPositions({
      about: { x: -700 + Math.random() * 35, y: -410 + Math.random() * 30 },
      work: { x: 320 + Math.random() * 35, y: -410 + Math.random() * 30 },
      skills: { x: -700 + Math.random() * 35, y: 10 + Math.random() * 30 },
      contact: { x: 320 + Math.random() * 35, y: 10 + Math.random() * 30 },
      terminal: { x: -235 + Math.random() * 30, y: 265 + Math.random() * 20 },
      snake: { x: -160 + Math.random() * 30, y: -605 + Math.random() * 20 },
    });
    setTilts({
      about: Number((Math.random() * 3 - 1.5).toFixed(1)),
      work: Number((Math.random() * 3 - 1.5).toFixed(1)),
      skills: Number((Math.random() * 3 - 1.5).toFixed(1)),
      contact: Number((Math.random() * 3 - 1.5).toFixed(1)),
      terminal: Number((Math.random() * 2 - 1).toFixed(1)),
      snake: Number((Math.random() * 3 - 1.5).toFixed(1)),
    });
    setOpenMenu(null);
  };

  // Dragging handlers
  const startPan = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    setOpenMenu(null);
    dragRef.current = {
      type: "pan",
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const startCardDrag = (
    id: CardId,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    e.stopPropagation();
    bringToFront(id);
    dragRef.current = {
      type: "card",
      cardId: id,
      startX: e.clientX,
      startY: e.clientY,
      originX: positions[id].x,
      originY: positions[id].y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const active = dragRef.current;
    if (!active) return;
    const dx = e.clientX - active.startX;
    const dy = e.clientY - active.startY;
    if (active.type === "pan") {
      setPan({ x: active.originX + dx, y: active.originY + dy });
    } else if (active.cardId) {
      const id = active.cardId;
      setPositions((prev) => ({
        ...prev,
        [id]: {
          x: active.originX + dx / zoom,
          y: active.originY + dy / zoom,
        },
      }));
    }
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const handleCopyEmail = async () => {
    playClick(650);
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  // Terminal submit
  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    playClick(540, 0.03);
    const cmd = raw.toLowerCase();
    const out = [`sameer@desk:~$ ${raw}`];

    if (cmd === "help") {
      out.push(
        "Commands: help, whoami, projects, skills, contact, open <card>, random, arrange, clear",
      );
    } else if (cmd === "whoami") {
      out.push(
        `${SITE_CONFIG.fullName} — AI & ML engineer, RAG & full-stack AI`,
        `${SITE_CONFIG.institution} · ${SITE_CONFIG.location}`,
      );
    } else if (cmd === "projects") {
      PROJECTS.forEach((p) => {
        out.push(
          `${p.index}. ${p.title}${p.isOpenSource ? " [OSS PR #26]" : ""} — ${p.tagline}`,
        );
      });
    } else if (cmd === "skills") {
      SKILL_GROUPS.forEach((g) => {
        out.push(`${g.category}: ${g.items.map((i) => i.name).join(", ")}`);
      });
    } else if (cmd === "contact") {
      out.push(`Email: ${SITE_CONFIG.email}`, `GitHub: ${SITE_CONFIG.githubUrl}`);
    } else if (cmd.startsWith("open ")) {
      const target = cmd.replace("open ", "").trim() as CardId;
      if (target in CARD_CONFIG) {
        openAndFocus(target);
        out.push(`Opened ${CARD_CONFIG[target].label}.`);
      } else {
        out.push(`Unknown card. Try: ${CARD_ORDER.join(", ")}`);
      }
    } else if (cmd === "random") {
      randomizeCards();
      out.push("Scattered all cards across the desk.");
    } else if (cmd === "arrange") {
      arrangeCards();
      out.push("Arranged cards cleanly.");
    } else if (cmd === "clear") {
      setTermLines([]);
      setTermInput("");
      return;
    } else {
      out.push(`Unknown command "${raw}". Type "help".`);
    }

    setTermLines((prev) => [...prev, ...out]);
    setTermInput("");
  };

  // Snake
  const startSnake = () => {
    playClick(660);
    const init: Point[] = [
      { x: 6, y: 6 },
      { x: 5, y: 6 },
      { x: 4, y: 6 },
    ];
    setSnake(init);
    setFood(randomFood(init));
    dirRef.current = { x: 1, y: 0 };
    setScore(0);
    setSnakeOver(false);
    setSnakeRunning(true);
  };

  useEffect(() => {
    if (!snakeRunning) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT") return;
      const cur = dirRef.current;
      let next: Point | null = null;
      if ((e.key === "ArrowUp" || e.key === "w") && cur.y !== 1)
        next = { x: 0, y: -1 };
      if ((e.key === "ArrowDown" || e.key === "s") && cur.y !== -1)
        next = { x: 0, y: 1 };
      if ((e.key === "ArrowLeft" || e.key === "a") && cur.x !== 1)
        next = { x: -1, y: 0 };
      if ((e.key === "ArrowRight" || e.key === "d") && cur.x !== -1)
        next = { x: 1, y: 0 };
      if (next) {
        e.preventDefault();
        dirRef.current = next;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [snakeRunning]);

  useEffect(() => {
    if (!snakeRunning) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = {
          x: prev[0].x + dirRef.current.x,
          y: prev[0].y + dirRef.current.y,
        };
        if (
          head.x < 0 ||
          head.y < 0 ||
          head.x >= GRID_SIZE ||
          head.y >= GRID_SIZE ||
          prev.some((s) => s.x === head.x && s.y === head.y)
        ) {
          setSnakeRunning(false);
          setSnakeOver(true);
          return prev;
        }
        const grown = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          playClick(780, 0.045);
          setScore((s) => {
            const ns = s + 1;
            setHighScore((hs) => Math.max(hs, ns));
            return ns;
          });
          setFood(randomFood(grown));
          return grown;
        }
        grown.pop();
        return grown;
      });
    }, 145);
    return () => window.clearInterval(id);
  }, [snakeRunning, food, playClick]);

  const zIndexOf = (id: CardId) => 15 + zOrder.indexOf(id);

  const projectBadges = useMemo(
    () => ["RAG", "PYTHON", "XAI", "VOICE", "CV", "FULL STACK", "OSS"],
    [],
  );

  const cardShellClass =
    "pointer-events-auto absolute overflow-hidden rounded-[18px] border-2 border-white/[0.16] bg-[#161722]/96 shadow-[8px_8px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md transition-[box-shadow,border-color] duration-200 hover:border-white/[0.28]";

  const dockIcons: { id: CardId; icon: React.ReactNode }[] = [
    { id: "about", icon: <User className="h-[18px] w-[18px]" /> },
    { id: "work", icon: <Briefcase className="h-[18px] w-[18px]" /> },
    { id: "skills", icon: <Layers className="h-[18px] w-[18px]" /> },
    { id: "contact", icon: <Mail className="h-[18px] w-[18px]" /> },
    { id: "terminal", icon: <Terminal className="h-[18px] w-[18px]" /> },
    { id: "snake", icon: <Gamepad2 className="h-[18px] w-[18px]" /> },
  ];

  return (
    <div
      data-band="dark"
      className="relative h-screen w-screen overflow-hidden text-[#f4f4f0] select-none transition-colors duration-500"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Ambient parallax glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 42% 38% at ${50 + pan.x * 0.02}% ${45 + pan.y * 0.02}%, ${theme.badge}18, transparent 70%)`,
        }}
      />

      {/* Centered Floating Top Pill Toolbar */}
      <div className="fixed inset-x-0 top-5 z-50 flex justify-center px-4">
        <div className="relative flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-[#181924]/88 px-3 py-2 text-[12.5px] font-medium text-[#d4d6e4] shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:gap-2 sm:px-5">
          <button
            type="button"
            onClick={fitAll}
            className="rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Fit all
          </button>
          <button
            type="button"
            onClick={minimiseAll}
            className="rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Minimise all
          </button>

          {/* Go to dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                playClick();
                setOpenMenu((m) => (m === "goto" ? null : "goto"));
              }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Go to
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
            {openMenu === "goto" && (
              <div className="absolute left-0 top-full mt-2 w-40 rounded-2xl border border-white/[0.12] bg-[#161722] p-1.5 shadow-2xl">
                {CARD_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openAndFocus(id)}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] text-[#d8dae8] transition-colors hover:bg-white/[0.08]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: CARD_CONFIG[id].headerBg }}
                    />
                    {CARD_CONFIG[id].label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={randomizeCards}
            className="rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Random
          </button>
          <button
            type="button"
            onClick={arrangeCards}
            className="rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Arrange
          </button>

          <span className="mx-1 hidden h-4 w-px bg-white/[0.14] sm:inline-block" />

          {/* Theme dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                playClick();
                setOpenMenu((m) => (m === "theme" ? null : "theme"));
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <Moon className="h-3.5 w-3.5 opacity-80" />
              Theme
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
            {openMenu === "theme" && (
              <div className="absolute right-0 top-full mt-2 w-40 rounded-2xl border border-white/[0.12] bg-[#161722] p-1.5 shadow-2xl">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      playClick(640);
                      setTheme(t);
                      setOpenMenu(null);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] text-[#d8dae8] transition-colors hover:bg-white/[0.08]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: t.badge }}
                    />
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/"
            className="rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            The site
          </Link>

          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 opacity-80" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 opacity-60" />
            )}
            <span className="hidden sm:inline">Sound</span>
          </button>
        </div>
      </div>

      {/* Pannable Architectural Grid */}
      <div
        onPointerDown={startPan}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={fitAll}
        className="relative flex h-full w-full cursor-grab items-center justify-center active:cursor-grabbing"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.grid} 1px, transparent 1px), linear-gradient(to bottom, ${theme.grid} 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      >
        {/* Scaled World Origin (Centered at 0,0) */}
        <div
          className="pointer-events-none relative h-0 w-0 transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* CENTERPIECE IDENTITY ANCHOR */}
          <div className="pointer-events-auto absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
            <div
              className="font-display flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-[#141418] shadow-xl transition-transform duration-300 hover:scale-105"
              style={{ backgroundColor: theme.badge }}
            >
              {SITE_CONFIG.monogram}
            </div>

            <h1 className="font-display mt-4 whitespace-nowrap text-[clamp(2.4rem,4vw,3.3rem)] font-bold leading-none tracking-[-0.03em] text-[#c7d2f0]">
              {SITE_CONFIG.fullName}
            </h1>

            <div className="mt-3 flex items-center gap-2 whitespace-nowrap text-[14.5px] text-[#a9afc2]">
              <span>AI &amp; ML engineer,</span>
              <span
                className="rounded-md px-2.5 py-0.5 text-[13px] font-semibold text-[#141418]"
                style={{ backgroundColor: theme.badge }}
              >
                RAG &amp; full-stack AI
              </span>
            </div>

            <p className="mt-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#7c8299]">
              {SITE_CONFIG.location}
            </p>

            {/* Interactive 4-Step Tour Card */}
            {tourStep !== null && (
              <div className="mt-7 w-[310px] rounded-[18px] border-2 border-white/[0.18] bg-[#161722]/96 p-5 text-left shadow-[6px_6px_0_0_rgba(255,255,255,0.12)]">
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.08em] text-[#141418]"
                    style={{ backgroundColor: theme.badge }}
                  >
                    {tourStep + 1} OF {TOUR_STEPS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(380);
                      setTourStep(null);
                    }}
                    className="font-mono-label text-[11px] text-[#9aa3ba] underline underline-offset-4 hover:text-white"
                  >
                    Skip
                  </button>
                </div>

                <h2 className="font-display mt-4 text-[17px] font-bold text-[#f4f4f0]">
                  {TOUR_STEPS[tourStep].title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#9ba1b6]">
                  {TOUR_STEPS[tourStep].body}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {TOUR_STEPS.map((_, idx) => (
                      <span
                        key={idx}
                        className="h-1.5 rounded-full transition-all"
                        style={{
                          width: idx === tourStep ? 18 : 6,
                          backgroundColor:
                            idx === tourStep
                              ? theme.badge
                              : "rgba(255,255,255,0.22)",
                        }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(620);
                      if (tourStep === TOUR_STEPS.length - 1) {
                        setTourStep(null);
                      } else {
                        setTourStep(tourStep + 1);
                      }
                    }}
                    className="rounded-lg border border-black/20 px-4 py-1.5 text-[12.5px] font-bold text-[#141418] transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: theme.badge }}
                  >
                    {tourStep === TOUR_STEPS.length - 1 ? "Done" : "Next"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* CARD 1: ABOUT */}
          {openCards.about && (
            <div
              onMouseDown={() => bringToFront("about")}
              style={{
                left: positions.about.x,
                top: positions.about.y,
                width: CARD_CONFIG.about.width,
                zIndex: zIndexOf("about"),
                transform: `rotate(${tilts.about}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("about", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.about.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <User className="h-3.5 w-3.5" />
                  About
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("about")}
                  aria-label="Close About"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418] transition-colors hover:bg-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-3.5 p-5 text-[13.5px] leading-[1.62] text-[#c7cbda]">
                <p>
                  I build AI stuff and anything else I find interesting — RAG
                  pipelines, deep learning models, voice agents, and full-stack
                  apps that ship beyond notebooks.
                </p>
                <p>
                  Currently pursuing B.Tech CSE (AI &amp; ML) at{" "}
                  <strong className="text-white">{SITE_CONFIG.institution}</strong>{" "}
                  and building from {SITE_CONFIG.location}.
                </p>
                <p className="text-[#9fa6ba]">
                  Almost forgot — welcome to the desk! Drag things around or
                  play Snake :)
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border-b-2 border-[#ffd83b] pb-0.5 text-[13px] font-semibold text-[#f4f4f0] hover:text-[#ffd83b]"
                >
                  {SITE_CONFIG.email}
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60" />
                  )}
                </button>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: "GITHUB", href: SITE_CONFIG.githubUrl },
                    { label: "LINKEDIN", href: SITE_CONFIG.linkedinUrl },
                    { label: "EMAIL", href: `mailto:${SITE_CONFIG.email}` },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="rounded-md bg-[#ffd83b] px-2.5 py-1 font-mono-label text-[10px] font-bold text-[#141418] transition-transform hover:-translate-y-0.5"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CARD 2: WORK */}
          {openCards.work && (
            <div
              onMouseDown={() => bringToFront("work")}
              style={{
                left: positions.work.x,
                top: positions.work.y,
                width: CARD_CONFIG.work.width,
                zIndex: zIndexOf("work"),
                transform: `rotate(${tilts.work}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("work", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.work.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <Briefcase className="h-3.5 w-3.5" />
                  Work
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("work")}
                  aria-label="Close Work"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418] transition-colors hover:bg-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="max-h-[300px] divide-y divide-white/[0.08] overflow-y-auto px-4 py-1.5">
                {PROJECTS.map((project, idx) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group flex items-start justify-between gap-3 py-3 transition-opacity hover:opacity-100"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="mt-0.5 font-mono-label text-[10.5px] tabular-nums text-[#7b8196]">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-[14px] font-semibold text-[#f4f4f0] group-hover:text-[#b9f6ca]">
                          <span className="truncate">{project.title}</span>
                          {project.isOpenSource && (
                            <GitPullRequest className="h-3 w-3 shrink-0 text-[#b9f6ca]" />
                          )}
                        </p>
                        <p className="mt-0.5 truncate text-[12px] text-[#9298ad]">
                          {project.tagline}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded bg-[#b9f6ca] px-2 py-0.5 font-mono-label text-[9.5px] font-bold uppercase text-[#111713]">
                      {projectBadges[idx] ?? "BUILD"}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CARD 3: STACK & SKILLS */}
          {openCards.skills && (
            <div
              onMouseDown={() => bringToFront("skills")}
              style={{
                left: positions.skills.x,
                top: positions.skills.y,
                width: CARD_CONFIG.skills.width,
                zIndex: zIndexOf("skills"),
                transform: `rotate(${tilts.skills}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("skills", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.skills.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <Layers className="h-3.5 w-3.5" />
                  Stack
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("skills")}
                  aria-label="Close Stack"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="max-h-[290px] space-y-3 overflow-y-auto p-4">
                {SKILL_GROUPS.slice(0, 3).map((group) => (
                  <div key={group.category}>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-[#8d94ab]">
                      {group.category}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.slice(0, 5).map((item) => (
                        <span
                          key={item.name}
                          className="rounded-md border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 text-[11.5px] text-[#dce2f0]"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CARD 4: CONTACT */}
          {openCards.contact && (
            <div
              onMouseDown={() => bringToFront("contact")}
              style={{
                left: positions.contact.x,
                top: positions.contact.y,
                width: CARD_CONFIG.contact.width,
                zIndex: zIndexOf("contact"),
                transform: `rotate(${tilts.contact}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("contact", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.contact.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <Mail className="h-3.5 w-3.5" />
                  Contact
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("contact")}
                  aria-label="Close Contact"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-3 p-4 text-[13.5px]">
                <p className="text-[#c5cadd]">
                  Open to AI/ML internships, research collabs, and product
                  builds.
                </p>
                <div className="flex items-center justify-between rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2 font-mono-label text-[11.5px]">
                  <span className="text-[#9fa7be]">Vadodara, IN</span>
                  <span className="tabular-nums text-white">{localTime} IST</span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fbcfe8] px-4 py-2 text-[13px] font-bold text-[#141418] transition-transform hover:-translate-y-0.5"
                >
                  Open contact page
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* CARD 5: TERMINAL */}
          {openCards.terminal && (
            <div
              onMouseDown={() => bringToFront("terminal")}
              style={{
                left: positions.terminal.x,
                top: positions.terminal.y,
                width: CARD_CONFIG.terminal.width,
                zIndex: zIndexOf("terminal"),
                transform: `rotate(${tilts.terminal}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("terminal", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.terminal.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <Terminal className="h-3.5 w-3.5" />
                  Terminal — sameer@desk
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("terminal")}
                  aria-label="Close Terminal"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="p-4 font-mono-label text-[11.5px] leading-[1.6] select-text">
                <div className="max-h-[155px] space-y-1 overflow-y-auto text-[#d4d6e8]">
                  {termLines.map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap break-words">
                      {line}
                    </p>
                  ))}
                  <div ref={termEndRef} />
                </div>
                <form
                  onSubmit={handleTerminalSubmit}
                  className="mt-2.5 flex items-center gap-2 border-t border-white/[0.1] pt-2"
                >
                  <span className="text-[#ddd6fe]">$</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder='Type "help"...'
                    className="w-full bg-transparent text-white placeholder:text-[#666b80] focus:outline-none"
                  />
                </form>
              </div>
            </div>
          )}

          {/* CARD 6: SNAKE */}
          {openCards.snake && (
            <div
              onMouseDown={() => bringToFront("snake")}
              style={{
                left: positions.snake.x,
                top: positions.snake.y,
                width: CARD_CONFIG.snake.width,
                zIndex: zIndexOf("snake"),
                transform: `rotate(${tilts.snake}deg)`,
              }}
              className={cardShellClass}
            >
              <div
                onPointerDown={(e) => startCardDrag("snake", e)}
                className="flex cursor-grab items-center justify-between px-4 py-2.5 text-[#141418] active:cursor-grabbing"
                style={{ backgroundColor: CARD_CONFIG.snake.headerBg }}
              >
                <span className="inline-flex items-center gap-2 text-[12.5px] font-bold">
                  <Gamepad2 className="h-3.5 w-3.5" />
                  Snake · {score} / hi {highScore}
                </span>
                <button
                  type="button"
                  onClick={() => closeCard("snake")}
                  aria-label="Close Snake"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/75 text-[#141418]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex flex-col items-center p-4">
                <div
                  className="grid overflow-hidden rounded-xl border border-white/[0.1] bg-[#0c0d14]"
                  style={{
                    gridTemplateColumns: `repeat(${GRID_SIZE}, 17px)`,
                    gridTemplateRows: `repeat(${GRID_SIZE}, 17px)`,
                  }}
                >
                  {Array.from({ length: GRID_SIZE * GRID_SIZE }).map(
                    (_, idx) => {
                      const x = idx % GRID_SIZE;
                      const y = Math.floor(idx / GRID_SIZE);
                      const isHead = snake[0]?.x === x && snake[0]?.y === y;
                      const isBody = snake.some(
                        (s, i) => i > 0 && s.x === x && s.y === y,
                      );
                      const isFood = food.x === x && food.y === y;
                      return (
                        <div key={idx} className="h-[17px] w-[17px] p-[1.5px]">
                          <div
                            className="h-full w-full rounded-[3px]"
                            style={{
                              backgroundColor: isHead
                                ? "#fed7aa"
                                : isBody
                                  ? "rgba(254,215,170,0.55)"
                                  : isFood
                                    ? "#ff5a36"
                                    : "rgba(255,255,255,0.03)",
                            }}
                          />
                        </div>
                      );
                    },
                  )}
                </div>
                <div className="mt-3 flex w-full items-center justify-between">
                  <button
                    type="button"
                    onClick={startSnake}
                    className="rounded-lg bg-[#fed7aa] px-3.5 py-1.5 font-mono-label text-[11px] font-bold uppercase text-[#141418]"
                  >
                    {snakeRunning
                      ? "Restart"
                      : snakeOver
                        ? "Retry"
                        : "Start"}
                  </button>
                  <span className="font-mono-label text-[10px] text-[#8d94ab]">
                    {snakeOver ? "Game Over" : "Arrow / WASD"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Floating Pastel App Dock */}
      <div className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/[0.12] bg-[#161722]/88 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          {dockIcons.map((item) => {
            const meta = CARD_CONFIG[item.id];
            const isOpen = openCards[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCard(item.id)}
                title={meta.label}
                aria-label={meta.label}
                className="group relative flex h-11 w-11 items-center justify-center rounded-xl text-[#141418] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 sm:h-12 sm:w-12"
                style={{ backgroundColor: meta.dockBg }}
              >
                {item.icon}
                {isOpen && (
                  <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-white" />
                )}
              </button>
            );
          })}

          <span className="mx-1 h-7 w-px bg-white/[0.14]" />

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1f5f9] text-[#141418] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 sm:h-12 sm:w-12"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e2e8f0] text-[#141418] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 sm:h-12 sm:w-12"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom-Right Floating Zoom Pill */}
      <div className="fixed bottom-5 right-5 z-50 hidden items-center gap-2 rounded-full border border-white/[0.12] bg-[#161722]/88 px-3 py-2 font-mono-label text-[12px] text-[#d4d6e4] shadow-xl backdrop-blur-xl sm:flex">
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => {
            playClick(460);
            setZoom((z) => Math.max(0.55, Number((z - 0.1).toFixed(2))));
          }}
          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/[0.1]"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[3.2rem] text-center tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => {
            playClick(620);
            setZoom((z) => Math.min(1.35, Number((z + 0.1).toFixed(2))));
          }}
          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/[0.1]"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
