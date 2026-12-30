# Phase 1 — Portfolio Reference Reconnaissance & Analysis

**Date:** 2026-12-29  
**Target Portfolio:** B.Tech CSE (AI & ML), VIT Chennai — AI Engineering, GenAI/LLM Applications, ML/DL, Full-Stack AI Products  
**Status:** Reconnaissance Complete (with documented access limitations on live browser inspections for References B & C due to quota exhaustion). No application code initialized; no packages installed.

---

## Executive Summary & Access Matrix

| Target | Access Status | Method | Notes |
| --- | --- | --- | --- |
| **Reference A:** `https://ayuuu-portfol-io.vercel.app/` | **Fully Inspected** | Live Browser (`1440×900` desktop & `390×844` mobile) | Full DOM, computed tokens, themes, interactions, and scroll states verified. |
| **Reference B:** `https://ashimrudrapaul.com/` | **Limited / Blocked (HTTP 429)** | Browser subagent hit quota exhaustion; supplemented by web search index only | **No live hover/animation/layout observations invented.** Only publicly indexed structure & links recorded. |
| **Reference C:** `https://atishaykasliwal.com/` | **Limited / Blocked (HTTP 429)** | Browser subagent hit quota exhaustion; paired with source repo inspection | Live greeting word list, exact timing curve, and repeat-visit storage gating require follow-up live verification once quota resets. |
| **Repo 1:** `github.com/emmabostian/developer-portfolios` | **Fully Inspected** | Live Browser | Strictly a curated Markdown/JSON link index (~2,146 portfolios), no license, no templates/source assets. |
| **Repo 2:** `github.com/atishay-kasliwal/atishaykasliwal.com` | **Partially Inspected** | Live Browser (GitHub Blame/Tree) | Read `package.json`, `src/` file tree, `src/main.js`, `index.html` (head/JSON-LD), and `src/style.css` root tokens. Did not complete reading `src/intro.js` or `#intro-loader` markup. |

---

## 1. Individual Reference Website Analysis

### 1.1 Reference A — `https://ayuuu-portfol-io.vercel.app/` (Ayush Agarwal)

**Positioning:** CS Undergrad | AI & Full-Stack Developer (`MIET · CSE (AI & ML)`).  
**Primary Influence for Us:** First half of the portfolio — Hero composition, About interactive card, Skills matrix, Experience sticky scroll-spy timeline, neo-brutalist border/shadow grammar, and typography scale.

#### Intro / Loader
- **None.** Renders immediately with HTTP `200` and zero splash screen.
- Hero name enters via pure CSS `@keyframes riseIn` (`0.72s cubic-bezier(.16,1,.3,1)`) inside `.name__line { overflow: hidden }`, sliding line 1 (`0ms` delay) and line 2 (`80ms` delay) from `translateY(105%)` / `opacity: 0` to `translateY(0)` / `opacity: 1`.

#### Verified Design Tokens & 4-Theme System (`data-theme` on `<html>`)
Clicking the navbar theme pill cycles through 4 themes:
1. **`dark-mint`** (default, label `Mint`):
   - Canvas: `#09090b` | Grid: `#80ef800e` | Surface: `#121216` | Surface Alt: `#18181d`
   - Ink: `#f4f4f5` | Muted: `#b4b4be` | Subtle: `#82828e`
   - Accent: `#80ef80` | Accent Ink: `#09090b` | Border: `#3a3a46` | Shadow Ink: `#25252e`
2. **`dark-lavender`** (`Lavender`): `#09090b` base, `#121218` surface, `#181820` surface-alt, `#f4f4f7` ink, `#d3d3ff` accent, `#3c3c4c` border, `#272736` shadow.
3. **`cream-mint`** (`Cream Mint`): `#f7f5ee` base, `#ffffff` surface, `#f0eee5` surface-alt, `#161616` ink/border/shadow, `#161616bd` muted, `#16161694` subtle, `#80ef80` accent.
4. **`cream-lavender`** (`Cream Lilac`): `#f7f5ee` base, `#ffffff` surface, `#f0eef7` surface-alt, `#161616` ink/border/shadow, `#d3d3ff` accent.

#### Verified Typography
- **Display / Sans:** `Space Grotesk`, `system-ui, -apple-system, sans-serif` (weights `400`, `500`, `700` self-hosted `.woff2`).
- **Mono / Labels:** `JetBrains Mono`, `ui-monospace, monospace` (weights `400`, `700` self-hosted; `500`/`600` declared).
- **Scale:**
  - Hero `h1.name`: `clamp(3.4rem, 13.5vw, 9.75rem)` (`156px` @ 1440px, `54.4px` @ 390px), weight `700`, line-height `0.84`, tracking `-0.045em`, uppercase.
  - Hero subtitle `.headline`: `clamp(1.5rem, 3.8vw, 3.25rem)`, weight `500` (`<b>` `700`), line-height `1.15`, tracking `-0.02em`, `max-width: 24ch`.
  - Section `h2`: `clamp(1.375rem, 2.6vw, 2.25rem)`, weight `700`, line-height `1.05`, tracking `-0.02em`.
  - Body: `1.0625rem` (`17px`), line-height `1.65`, measure `62ch`.
  - Eyebrow: `0.75rem` (`12px`), weight `600`, tracking `0.14em`, uppercase `JetBrains Mono`, paired with a `flex: 1` `2px` horizontal rule.
  - Hero stats: `clamp(1.625rem, 3.2vw, 2.25rem)`, `tabular-nums`, `--accent`; labels `0.72rem` uppercase mono.

#### Borders, Shadows & Surface Grammar
- Tactile neo-brutalist system: `--bw: 2px`, `--radius-card: 14px`, `--radius-chip: 8px`, `--radius-pill: 999px`.
- Hard offset shadows: `--shadow-hard: 4px 4px 0 0 var(--shadow-ink)`, `--shadow-hard-lg: 6px 6px 0 0 var(--shadow-ink)`, `--shadow-accent: 5px 5px 0 0 var(--accent)`.
- **Important nuance observed:** By default, Reference A does **not** flip between true light and dark sections on scroll—it alternates subtle dark tonal shifts separated by `2px solid var(--border)` rules (users must toggle theme to see cream). **For our portfolio**, we should intentionally alternate true light (editorial warm cream) and true dark (obsidian) bands within the *same* scroll experience, rather than hiding light mode behind a toggle.

#### Stack Hints Observed
- Next.js App Router (`/_next/static/chunks/app/...`), Tailwind CSS v4.3.5 + custom `.site` CSS custom properties, self-hosted fonts, zero `<canvas>` or `<video>` on `/`.
- Animations on `/` are lightweight CSS keyframes/transitions + vanilla `data-*` state attributes (`data-stuck`, `data-far`, `data-flipped`, `data-on`, `data-open`) rather than heavy WebGL or GSAP on the landing DOM.

---

### 1.2 Reference B — `https://ashimrudrapaul.com/` (Ashim Rudra Paul)

**Access Limitation:** Live browser inspection was stopped by HTTP `429` (`RESOURCE_EXHAUSTED`) quota exhaustion on the browser subagent. **No visual tokens, computed fonts, exact card layouts, hover effects, or scroll animations are claimed or invented here.**

**Verified Public Index Facts Only:**
- **Positioning:** Software Engineer | Gen AI Engineer & Cloud Architect (listed in `emmabostian/developer-portfolios`).
- **Selected Work / Projects:** Features end-to-end full-stack products, cloud systems, and AI applications (e.g., `oneicons.com` and enterprise/client case studies).
- **Contact & Footer Structure:**
  - Dedicated contact flow with direct email preferred for project inquiries, roles, or system consultations, plus an interactive structured inquiry form on `/contact`.
  - Developer & social profiles linked: GitHub, LinkedIn, X/Twitter, WhatsApp, Medium, Dev.to, Stack Overflow.
- **Follow-up Needed (Before Coding Projects/Footer):** Run a quick live browser inspection of `ashimrudrapaul.com` once quota resets to verify exact hover reveals, modal vs. route project transitions, footer wordmark/navigation layout, and mobile card reflow.

---

### 1.3 Reference C — `https://atishaykasliwal.com/` (Atishay Kasliwal)

**Access Limitation:** Live browser inspection was stopped by HTTP `429` quota exhaustion on the browser subagent. **Exact live greeting word list, timing/pacing curve per word, exit curve/clip-path, and live `sessionStorage`/`localStorage` persistence were NOT directly observed.**

**Verified Facts from Source Repository (`atishay-kasliwal/atishaykasliwal.com`):**
- **Positioning:** Software & AI Engineer (New York, open to relocation); distributed systems & LLM products.
- **Root Visual Tokens Observed (`src/style.css`):**
  - Background: `#000` (`theme-color: #000000`)
  - Ink: `#efefec` | Soft: `#b6b5ae` | Muted: `#848480` | Accent: `#8c5eff`
  - Fonts: `@fontsource-variable/geist` (`"Geist Variable"`) and `@fontsource-variable/geist-mono` (`"Geist Mono Variable"`)
  - Viewport lock: `html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; overscroll-behavior: none; }` (app-shell/single-screen scroll-story paradigm on desktop!)
  - Emoji normalization: `html { font-variant-emoji: text; }` (prevents iOS rendering arrows/asterisks like `↗` and `✳` as colorful emojis).
- **Architecture & Motion Clues Observed (`src/main.js`):**
  - Modular vanilla JS + Vite (`^7.1.0`) — **not** Next.js, **no** Framer Motion, **no** GSAP, **no** Lenis.
  - Explicit intro module: `startIntro()` imported from `./intro.js` (called after `setupInfoSheet()` and before `setupHeroFit()`).
  - Scroll-driven story + horizontal carousel system: `setupScrollStory({ onScroll: delta => carousels.forEach(...) })` and `createProjectCarousel(...)` with `createProjectPreview(...)`.
  - Section accordions (`setupSectionAccordion`), rotating hero quotes (`setupHeroQuotes` gated to `(min-width: 1281px) and (min-height: 741px)`), and a lazy-loaded 3D QR tree (`three` `0.185.1` imported dynamically inside `requestIdleCallback` *only* on wide viewports and *never* when `prefers-reduced-motion: reduce` matches).
  - Live GitHub activity refresh deferred `2000ms` after `load` specifically so it does not compete with intro animation painting.
- **Follow-up Needed:** Once quota resets, inspect `src/intro.js` and the live `atishaykasliwal.com` load sequence to record exact greetings, pacing, SVG curve vs. slide-up exit, and `sessionStorage` gating.

---

## 2. Section-by-Section Breakdown (Reference A Verified)

| # | Section | Layout | Key Visual / Interactive Details |
| --- | --- | --- | --- |
| 0 | **Navbar (`.bar`)** | Fixed `64px` top bar, `backdrop-filter: blur(12px)` | Left: `44×44px` accent monogram square. Right: 5 links, theme switcher pill with live dot, Résumé PDF pill. Border turns solid `2px` on scroll (`data-stuck="1"`). |
| 1 | **Hero** | `100svh` centered flex column | `88×88px` masked CSS grid + top radial accent glow + pointer-tracking `260px` spotlight. Giant 2-line uppercase `Space Grotesk` name, bolded subtitle, fill-sweep CTA, dashed secondary pill, 4-item `tabular-nums` stats strip. |
| 2 | **About (`#about`)** | 2-col grid (`0.82fr 1.18fr`) | Left: **interactive 3D flip ID card** (`4/5` ratio, `perspective: 1100px`, front = ID badge, back = Spec Sheet / Currently Shipping). Right: editorial lede + concise narrative paragraphs. |
| 3 | **Skills (`#skills`)** | 3-row grouped matrix | `11rem` monospace uppercase category labels on left + flex-wrapped `.s-tool` badge chips on right. Highlighted accent chips for core AI/CV skills. Lift `-2px` + hard accent shadow on hover. |
| 4 | **Experience (`#experience`)** | 2-col grid (`0.82fr 1.58fr`) | Left: **sticky role index** with scroll-spy `data-on="1"` accent dot scaling `1.25×`. Right: stacked hard-shadowed role cards with monospace dates, impact bullets, and tech pills. |
| 5 | **Selected Work (`#work`)** | Alternating 2-col rows | Even rows reverse media/text via `order: 2`. `16/10` preview frames with `-3px, -3px` lift + `8px 8px` accent shadow on hover; links to `/work/<slug>`. |
| 6 | **Credentials** | 3-col card grid | Education, Hackathons & Impact, Certifications. |
| 7 | **Contact (`#contact`)** | Centered closer + teaser | Dual soft radial glows, large headline, underlined email link, social/resume pills, optional dashed callout card. |
| 8 | **Footer (`.foot`)** | Single-row minimal bar | Left: Name & location. Right: closing note. |

---

## 3. Visual Design Observations (What to Adopt vs. What to Evolve)

- **Adopt:**
  - Giant uppercase display typography paired with disciplined monospace eyebrows (`letter-spacing: 0.14em`) and horizontal rules.
  - `tabular-nums` on all stat counters, dates, and project indices (`01`–`04`).
  - `html { font-variant-emoji: text; }` from Atishay's CSS to prevent iOS turning arrows like `↗` into colorful emojis.
  - Interactive 3D flip card / spec-sheet concept in About (reimagined as an **AI Engineer Dossier / Model Card**).
  - Sticky left-hand scroll-spy index in Experience.
  - Zero-network-contention deferral pattern (never fetch live GitHub/telemetry APIs until after the intro loader finishes painting).
- **Evolve (Make Ours Distinct & Richer):**
  - Reference A stays dark unless the user clicks the theme pill. **We will design an intentional multi-band light/dark narrative rhythm** (Dark Loader → Obsidian Hero → Warm Editorial Paper About & Skills → Deep Charcoal/Obsidian Experience → Warm Paper Projects Index OR High-Contrast Dark Projects Showcase → Obsidian Contact & Giant Wordmark Footer).
  - Reference A uses zero `<canvas>` effects and relies on CSS hard shadows. We will add **subtle, GPU-composited shader/canvas or procedural grain + smooth Framer Motion/GSAP scroll choreography** without hurting Lighthouse performance.
  - Reference A's mobile drawer overlaps the header burger button with no internal close (`×`) button. **We will include an explicit, accessible `×` close button inside the mobile drawer** and proper focus trapping.

---

## 4. Animation & Interaction Inventory

| Pattern | Source | Implementation Mechanism | Accessibility / Perf Note |
| --- | --- | --- | --- |
| Staggered masked hero line rise | Ref A | `overflow: hidden` wrapper + `translateY(105% → 0)`, `0.72s cubic-bezier(.16,1,.3,1)` | CSS/Framer Motion; instant under `prefers-reduced-motion`. |
| Pointer-tracking hero spotlight | Ref A | CSS custom props `--sx`, `--sy` driving `260px` radial-gradient | Disable on `(hover: none)` / touch devices. |
| Horizontal fill-sweep CTA | Ref A | Pseudo-element `.cta__fill` with `scaleX(0 → 1)` | Pure compositor `transform`. |
| 3D Flip ID / Model Card | Ref A | `perspective: 1100px`, `preserve-3d`, `rotateY(180deg)` click toggle | Add `aria-pressed` & keyboard `Enter`/`Space` support. |
| Sticky scroll-spy timeline | Ref A | `position: sticky` + `IntersectionObserver` toggling active index | Hide left index or convert to pill bar on mobile. |
| Custom magnetic dot/ring cursor | Ref A | `8×8px` dot → `24×24px` ring on fine pointers | Strictly gated behind `@media (hover: hover) and (pointer: fine)`. |
| Conditional heavy 3D/JS lazy load | Ref C repo | Dynamic `import()` inside `requestIdleCallback` after `load` | Skip entirely when `prefers-reduced-motion: reduce`. |
| Multilingual intro curtain loader | Ref C (concept) | Full-screen overlay cycling greetings → curved/clip-path exit | Gate with `sessionStorage` so it plays once per session; add skip click & reduced-motion bypass. |

---

## 5. Useful Source Repositories & Implementation Patterns

### 5.1 `emmabostian/developer-portfolios`
- **Stats (observed Dec 29, 2026):** `28.1k` stars, `5.5k` forks, `2,146` counted portfolios (`2,172` list items rendered), Python 100% maintenance scripts, **no LICENSE**.
- **What it actually is:** Strictly a curated alphabetical link index (`README.md` + auto-generated `feed.json`) with Python link/parking-redirect/emoji validation tooling (`src/`, `tests/`, `.github/workflows/`).
- **Contains reusable UI assets/templates?** **No.** All three references (`Ayush Agarwal`, `Ashim Rudra Paul`, `Atishay Kasliwal`) appear strictly as external hyperlinks.
- **Useful for us:** Quick discovery of AI/ML (`311` matching entries) and Creative Frontend (`15` explicit creative, `111` frontend) peer benchmarks.

### 5.2 `atishay-kasliwal/atishaykasliwal.com`
- **License:** None observed in root (do **not** copy code or assets).
- **Verified `package.json` Stack:**
  - Build: `vite` (`^7.1.0`)
  - Fonts: `@fontsource-variable/geist` (`^5.3.0`), `@fontsource-variable/geist-mono` (`^5.3.0`)
  - Data viz / 3D: `d3-array`, `d3-ease`, `d3-force`, `d3-selection`, `d3-transition`, `d3-zoom`, `three` (`0.185.1`)
  - Misc: `react` / `react-dom` (`^19.3.1`), `qrcode`, `heic-to`, `unpdf`, `sharp` (`0.35.5` for responsive thumbnail generation)
- **Architectural Patterns Worth Adopting (Conceptually):**
  1. **Self-hosted variable fonts** (`@fontsource-variable/geist` or `next/font`) for zero FOIT/CLS.
  2. **Build-time responsive image pipeline** (`sharp`) + SEO/JSON-LD `ProfilePage` / `Person` / `ItemList` structured data in `<head>`.
  3. **Bandwidth discipline on intro:** defer secondary API fetches (`2000ms` post-load) and lazy-load any 3D/heavy visuals via `requestIdleCallback`.
  4. **Explicit `prefers-reduced-motion` gating** before mounting 3D or continuous scroll choreography.

---

## 6. Recommended Technology & Animation Libraries

| Layer | Choice | Why (Specific to This Portfolio) |
| --- | --- | --- |
| **Framework** | **Next.js (App Router) + TypeScript** | Matches Ref A's clean routing (`/`, `/work/[slug]`, `/resume`), supports `next/font`, Server Components for SEO/JSON-LD, static export or Vercel deployment, and fast image optimization. |
| **Styling** | **Tailwind CSS v4 + CSS Custom Properties** | Lets us define semantic section tokens (`--surface-dark`, `--surface-cream`, `--accent`, etc.) cleanly so light/dark band transitions stay maintainable and responsive. |
| **Typography** | **Display:** `Space Grotesk` or `Syne` / `Instrument Serif` (editorial contrast)<br>**Body:** `Geist` (`next/font/google`)<br>**Mono:** `JetBrains Mono` / `Geist Mono` | Preserves editorial boldness while distinguishing our voice from Ref A (Space Grotesk only) and Ref C (Geist only). |
| **Primary Motion** | **Framer Motion (`motion/react`)** | Best-in-class for the **multilingual loader (`AnimatePresence`)**, **layoutId tab/filter transitions**, **3D Model Card flip**, **Project Detail Drawer/Modal**, and accessible `MotionConfig reducedMotion="user"`. |
| **Scroll Choreography** | **Lenis** (smooth scroll) + **CSS Scroll-Driven Animations / Framer `useScroll`** | Smooth, weighty inertial scrolling across alternating light/dark bands without the overhead of heavy GSAP bundles unless complex pinned scrubbing is added later. |
| **Icons** | **`lucide-react`** | Crisp, lightweight stroke icons matching editorial mono labels (`ArrowUpRight`, `X`, `Github`, `Linkedin`, `Copy`, `Check`). |
| **Optional Subtle 3D/Visuals** | **Pure CSS gradients + SVG noise grain** (Phase 1/2 MVP); lazy-loaded Canvas/Three.js **only** if adding an interactive hero shader or AI node graph later | Follows Ref A & Ref C's perf discipline: fast LCP, crisp 60fps everywhere, zero WebGL crashes on low-end mobile devices. |

---

## 7. Proposed Portfolio Sitemap & Section Order

```text
/ (Main Editorial Single-Page Experience)
├── 0. Full-Screen Multilingual Intro Loader (sessionStorage-gated, skippable)
├── 1. Adaptive Fixed Navbar (light/dark aware per band, resume CTA, mobile drawer with ×)
├── 2. Hero [DARK · Obsidian #09090B]
├── 3. About & Interactive AI Engineer Dossier Card [LIGHT · Warm Paper #F6F3EC]
├── 4. Technical Stack / AI & Full-Stack Matrix [LIGHT · Warm Alabaster #EDE8DD]
├── 5. Experience & Milestones (Sticky Scroll-Spy) [DARK · Obsidian #0C0C0F]
├── 6. Selected Work / Case Study Showcase [LIGHT · Warm Paper #F6F3EC]
│       ├── 01. AeroSense AI  (Deep Learning · Multimodal Air Quality)
│       ├── 02. MeetMind AI   (RAG · Video & YouTube Summarisation)
│       ├── 03. CareSim AI    (Conversational Voice Simulation)
│       └── 04. Nivara AI     (Complaint Management & Image Classification)
├── 7. Credentials & Campus (VIT Chennai, Hackathons, Certs) [DARK · Soft Charcoal #111115]
├── 8. Contact & Availability [DARK · Obsidian #09090B]
└── 9. Editorial Footer (Oversized signature wordmark + nav + IST live clock)

/work/[slug] (Dedicated Case Study Routes — SEO-friendly & shareable)
├── /work/aerosense-ai
├── /work/meetmind-ai
├── /work/caresim-ai
└── /work/nivara-ai
```

---

## 8. Recommended Visual Design System (Summary)

Full tokens and component specs live in [DESIGN_BLUEPRINT.md](file:///c:/Users/samee/sameer-portfolio/docs/DESIGN_BLUEPRINT.md).

- **Palette Direction:** *Warm Editorial Paper* (`#F6F3EC` / `#EDE8DD` with `#141413` ink) alternating with *Obsidian Slate* (`#09090B` / `#111115` with `#F4F4F0` ink) and a distinctive **Electric Signal Accent** (e.g., `#A3E635` Cyber Lime *or* `#6D5DF6` Neural Indigo *or* `#FF5A36` Signal Vermilion — final pick at user approval; **Signal Lime `#84E157` or Neural Indigo `#7C6EFF`** both pair strongly with AI/ML without feeling generic neon).
- **Border & Shadow Grammar:** Refine Ref A's heavy neo-brutalism slightly into **Editorial Precision** — `1px–1.5px` crisp borders on light/dark bands, generous whitespace, subtle tactile lift (`-2px`/`-3px`) with crisp offset accent shadow reserved for key CTAs and active cards.

---

## 9. Desktop & Mobile Behaviour

| Area | Desktop (`≥1024px`) | Tablet / Mobile (`<768px`, tested target `390×844`) |
| --- | --- | --- |
| **Intro Loader** | Centered `clamp(2.5rem, 6vw, 5.5rem)` multilingual greeting + curved bottom curtain wipe | Centered, safe-area padded, slightly faster cadence (~1.8–2.2s total), tap anywhere to skip |
| **Navbar** | Monogram + 5 links + Resume button + adaptive dark/light surface detection | Monogram + Resume icon/short pill + burger button; slide-over drawer with **explicit `×` close button**, scrim click, and `Escape` |
| **Hero** | Masked 2-line display name + AI/ML positioning + dual CTAs + horizontal `tabular-nums` stats + pointer spotlight | Single-column reflow, `clamp(2.8rem, 11vw, 3.6rem)` name, 2×2 stats grid, spotlight disabled |
| **About** | 2-col (`0.8fr / 1.2fr`) with sticky/interactive 3D flip Model Card | Stacked 1-col; card aspect `4/5` max-width `340px`, tap to flip clearly signposted |
| **Skills** | Category label (`11rem`) + wrapped interactive badge grid | Stacked category header above badge chips, full-width wrap, zero horizontal overflow |
| **Experience** | Sticky left role index with scroll-spy + right stacked cards | Single column; left index hidden or converted into compact horizontal jump pills |
| **Projects** | Asymmetric alternating rows (or filterable grid + hover preview) + Quick-View Drawer & `/work/[slug]` | Consistent stacked order (visual always above text), tap opens drawer/route cleanly |
| **Custom Cursor** | Fine-pointer only dot/ring expanding over interactive targets | Completely disabled on touch (`@media (hover: none), (pointer: coarse)`) |

---

## 10. Implementation Risks & Technical Considerations

1. **Unverified live details on References B & C:** Because HTTP `429` blocked browser inspections of `ashimrudrapaul.com` and `atishaykasliwal.com`, confirm the exact loader greeting script/timing and project card hover/detail mechanics once quota resets (or confirm our proposed original design in `DESIGN_BLUEPRINT.md`).
2. **Light ↔ Dark band transitions & Navbar contrast:** A fixed transparent navbar crossing between `#09090B` and `#F6F3EC` will lose contrast unless it uses an `IntersectionObserver` per section to flip `data-nav-theme="light" | "dark"` smoothly.
3. **Multilingual Webfont Subset & Flash:** Non-Latin greetings (Devanagari/Hindi `नमस्ते`, Tamil `வணக்கம்`, Japanese `こんにちは`, etc.) can cause FOUT or heavy font downloads. Use system fallbacks or narrowly subsetted Noto fonts (`preload: false` except primary script) so LCP stays fast.
4. **Loader SEO & First Contentful Paint:** Never hide the entire DOM with `display: none` or block SSR HTML. Render the real hero underneath (`visibility: visible`) with the loader as an `aria-hidden="true"` fixed overlay that exits cleanly; respect `prefers-reduced-motion` by skipping straight to content.
5. **Mobile `100svh` & `overflow-x` clipping:** Use `min-h-[100svh]` (not `100vh`) to avoid iOS Safari address-bar jump, and `overflow-x: clip` (not `hidden`, which breaks `position: sticky` in the Experience timeline).
