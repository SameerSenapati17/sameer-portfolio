# Design Blueprint — AI & ML Engineer Portfolio

**Owner:** B.Tech CSE (AI & ML), VIT Chennai  
**Positioning:** AI Engineering · Generative AI & LLM Applications · Machine Learning & Deep Learning · Full-Stack AI Products  
**Status:** Proposed Blueprint — Awaiting Approval Before Project Initialization

---

## 1. Creative Direction & Original Identity

Rather than copying any single reference or defaulting to a generic neon-dark template, the portfolio blends **three distinct editorial influences** into one cohesive identity:

1. **Opening Ritual (Loader — inspired conceptually by Ref C):** A crisp, memorable, session-gated multilingual greeting loader featuring languages relevant to India & global tech (**English → Hindi → Tamil → French → Japanese → Arabic → English**) before lifting like a curved theater curtain onto the hero.
2. **Structure & Interactive Tactility (First Half — inspired by Ref A):** Bold oversized typography, masked line-rise hero entry, pointer spotlight, interactive 3D-flip **AI Engineer Model Card / Dossier** in About, structured AI/Full-Stack Skills matrix, and sticky scroll-spy Experience timeline.
3. **Case-Study Depth & Editorial Closer (Second Half — our own synthesis ready for Ref B refinement):** High-contrast project showcase for **AeroSense AI, MeetMind AI, CareSim AI, and Nivara AI** with hover preview depth, quick-inspect drawer + dedicated `/work/[slug]` pages, availability-driven Contact section, and an oversized signature Footer.

**Core Differentiator:** Intentional **multi-band Light ↔ Dark alternating narrative** on a single scroll — moving cleanly between *Obsidian (`#09090B`)* and *Warm Editorial Paper (`#F6F3EC`)* — paired with **subtle SVG paper/film grain**, crisp `1px–1.5px` structural rules, and disciplined `tabular-nums` monospace metadata.

---

## 2. Visual Design System Tokens

### 2.1 Color System (Dual-Band Alternating Palette)

| Token | Dark Band (`data-band="dark"`) | Light Band (`data-band="light"`) | Usage |
| --- | --- | --- | --- |
| `--bg-primary` | `#09090B` (Obsidian) | `#F6F3EC` (Warm Paper) | Hero, Experience, Contact / About, Projects |
| `--bg-secondary` | `#111115` (Deep Slate) | `#EDE8DD` (Warm Alabaster) | Credentials, Footer / Skills matrix |
| `--surface` | `#141419` | `#FFFFFF` | Cards, Model Card, Modal/Drawer |
| `--ink` | `#F4F4F0` | `#141413` | Primary headings & high-contrast text |
| `--ink-muted` | `#B0B0BA` | `#4A4A46` | Body prose & secondary descriptions |
| `--ink-subtle` | `#7E7E8A` | `#6E6E68` | Eyebrows, timestamps, indices |
| `--border` | `#2C2C36` | `#D4CFC3` | Hairline/1.5px rules & card frames |
| `--accent` | `#FF5A36` (Signal Vermilion)* | `#D94122` (Deep Vermilion)* | Active dots, eyebrows, CTAs, flip card |
| `--accent-soft` | `rgba(255, 90, 54, 0.14)` | `rgba(217, 65, 34, 0.10)` | Highlighted skill pills, hover tints |

> *Alternative Accent Options (easy 1-token swap at approval):*  
> - **Option 1 (Recommended): Signal Vermilion (`#FF5A36` / `#D94122`)** — warm, editorial, rare in AI portfolios, pops sharply on both `#F6F3EC` paper and `#09090B` obsidian.  
> - **Option 2: Cyber Mint (`#7AF08A` / `#16803C`)** — high-tech engineering vibe (closer to Ref A).  
> - **Option 3: Neural Indigo (`#8B7CFF` / `#5242E8`)** — closer to Ref C (`#8c5eff`) and modern AI research labs.

### 2.2 Typography System

| Role | Font Family | Size / Clamp | Weight | Line Height / Tracking |
| --- | --- | --- | --- | --- |
| **Display / Hero Name** | `Space Grotesk` | `clamp(3.1rem, 12.5vw, 9.25rem)` | `700` | `0.86` / `-0.045em` |
| **Section Title (`h2`)** | `Space Grotesk` | `clamp(1.75rem, 3.6vw, 3rem)` | `700` | `1.02` / `-0.025em` |
| **Editorial Pull / Lede** | `Space Grotesk` | `clamp(1.3rem, 2.2vw, 1.85rem)` | `500` | `1.3` / `-0.015em` |
| **Body Copy** | `Geist` | `1.0625rem` (`17px`) | `400` | `1.65` / `0em` (`max-w: 62ch`) |
| **Eyebrow / Metadata** | `JetBrains Mono` | `0.75rem` (`12px`) | `500–600` | `1.2` / `0.14em` (UPPERCASE) |
| **Stats / Indices** | `JetBrains Mono` | `clamp(1.5rem, 3vw, 2.2rem)` | `700` | `1.0` / `-0.03em` (`tabular-nums`) |

- **Global CSS polish:** `html { font-variant-emoji: text; }` to prevent iOS turning arrows (`↗`, `↓`) into emoji icons.

### 2.3 Elevation, Borders & Spacing
- Container max-width: `1220px` with responsive horizontal gutter `clamp(1.25rem, 5vw, 4.5rem)`.
- Section vertical padding: `clamp(4.5rem, 10vw, 8.5rem)`.
- Border widths: `1.5px` crisp structural lines on cards & dividers (lighter than Ref A's chunky `2px`, keeping editorial refinement).
- Radii: Cards `14px`, chips `8px`, CTAs/status badges `999px`.
- Interactive shadow (used sparingly on primary CTA, flipped card, hovered project card): `5px 5px 0 0 var(--accent)`.

---

## 3. Section-by-Section Implementation Specification

### Section 0 — Multilingual Intro Loader (`components/IntroLoader.tsx`)
- **Trigger & Persistence:** Runs **once per browser session** using `sessionStorage.setItem('portfolio_intro_seen', '1')`. Bypassed immediately if `prefers-reduced-motion: reduce` matches or if already seen.
- **Visual Design:** Full-viewport fixed overlay (`z-50`, `#09090B` obsidian background, faint radial glow), centered greeting word with a small pulsing `--accent` dot indicator directly before it (`• Hello`).
- **Proposed Greeting Sequence (~2.1s total):**
  1. `Hello` (English — hold `240ms`)
  2. `नमस्ते` (Hindi — hold `180ms`)
  3. `வணக்கம்` (Tamil — *nod to VIT Chennai* — hold `180ms`)
  4. `Bonjour` (French — hold `140ms`)
  5. `こんにちは` (Japanese — hold `140ms`)
  6. `مرحبا` (Arabic — hold `140ms`)
  7. `Welcome.` (English finale — hold `320ms`)
- **Exit Transition:** Curtain slides smoothly upward (`y: "0%" → "-100%"`, `0.75s` custom ease `[0.76, 0, 0.24, 1]`) with a subtle curved SVG bottom edge flattening as it leaves the viewport, revealing the Hero staggered underneath.
- **Accessibility & UX:** Click/tap or press `Space`/`Escape` anywhere to skip immediately; `aria-hidden="true"` so screen readers immediately read the Hero; real Hero HTML is SSR-rendered underneath for zero SEO penalty.

### Section 1 — Adaptive Fixed Navbar (`components/Navbar.tsx`)
- Fixed `64px` top bar (`z-40`) with `backdrop-filter: blur(12px)`.
- **Band-aware contrast:** Uses an `IntersectionObserver` across `[data-band]` sections to flip `data-nav-theme="dark" | "light"` smoothly as the user scrolls from Obsidian to Warm Paper and back.
- **Desktop Layout:** Left = monogram square + subtle `LIVE · IST` status dot; Right = `About`, `Skills`, `Experience`, `Projects`, `Contact`, and `Résumé ↓` pill.
- **Mobile Layout (`<860px`):** Monogram + compact `Résumé` pill + hamburger trigger. Opens slide-over drawer (`min(20rem, 84vw)`) with **explicit top-right `×` close button**, backdrop scrim close, `Escape` key handler, and focus return.

### Section 2 — Hero (`data-band="dark"` · `#09090B`)
- **Height:** `min-h-[100svh]` centered editorial stack.
- **Layered Background:** Subtle `84×84px` CSS hairline grid masked radially + faint SVG noise overlay (`opacity: 0.03`) + top-center radial `--accent` glow + pointer-tracking `280px` spotlight (`@media (hover: hover)` only).
- **Content Stack:**
  - Status eyebrow: `● B.Tech CSE (AI & ML) · VIT Chennai · Open to AI/ML Internships & Collabs`
  - Giant 2-line masked `h1`: Line 1 (`--ink`) + Line 2 (`--accent`) using `translateY(105% → 0)` stagger synced to finish right after the loader curtain lifts.
  - Display subtitle (`max-w-[26ch]`): *"Building **applied AI systems**, **RAG pipelines**, and **full-stack products** that actually ship."*
  - CTAs: Primary fill-sweep pill `"Explore Selected Work →"` + Secondary hairline pill `"Download Résumé ↓"`.
  - Bottom `tabular-nums` stats strip separated by `1px` top border (e.g., `4+` Featured AI Systems, `AI & ML` Specialization, `VIT '27/28` Graduation — exact year/metrics to be filled with real data).

### Section 3 — About & Interactive Model Card (`data-band="light"` · `#F6F3EC`)
- **Layout:** Asymmetric 2-column grid (`0.82fr / 1.18fr`).
- **Left — Interactive 3D Flip "AI Engineer Model Card":**
  - Aspect ratio `4/5`, `perspective: 1100px`, keyboard-accessible button (`aria-pressed`).
  - **Front:** Header tag (`MODEL CARD · v1.0` + `CLICK TO FLIP ↻`), monogram / portrait frame, Name, *AI & Full-Stack Engineer*, VIT Chennai badge, bottom accent bar (`GenAI · Deep Learning · Full-Stack`).
  - **Back:** Structured ML-inspired "Spec Sheet" — *Primary Focus*, *Core Stack*, *Flagship Builds* (`AeroSense AI`, `MeetMind AI`), *Based in* (`Chennai, India`), *Currently Exploring* (`Agentic RAG & Voice AI`).
- **Right — Editorial Narrative:** Large pull-quote lede + 2 concise, human paragraphs emphasizing engineering rigor (moving from notebooks/models to deployed, usable products).

### Section 4 — Skills Matrix (`data-band="light"` · `#EDE8DD`)
- **Layout:** Clean horizontal grouped matrix (`11rem` monospace category label left, wrapped interactive chips right, `1px` hairline row dividers).
- **Groups tailored to your profile:**
  1. **AI, GenAI & ML:** `PyTorch`, `LLMs & Prompting`, `RAG Pipelines`, `Vector DBs / FAISS`, `LangChain`, `Computer Vision`, `Deep Learning`, `Voice / Speech AI` *(core chips softly tinted `--accent-soft`)*
  2. **Languages & Backend:** `Python`, `TypeScript`, `JavaScript`, `FastAPI`, `Node.js`, `REST APIs`, `SQL`
  3. **Frontend & Product:** `React`, `Next.js`, `Tailwind CSS`, `Framer Motion`
  4. **Data & Infrastructure:** `PostgreSQL`, `MongoDB`, `Docker`, `Git`, `Vercel / Cloud`
- **Interaction:** Category hover dims sibling rows slightly (`opacity: 0.65`) or chip hover lifts `-2px` with crisp `--accent` shadow.

### Section 5 — Experience & Milestones (`data-band="dark"` · `#0C0C0F`)
- **Layout:** 2-column grid (`0.78fr / 1.62fr`). **Must use `overflow-x: clip` on ancestors so `position: sticky` works reliably.**
- **Left Sticky Index:** Eyebrow + `Where I've built` heading + vertical role/milestone list with animated scroll-spy indicator dot (`scale: 1 → 1.3`, `--accent` fill).
- **Right Stacked Cards:** Hard-outlined dark cards (`#141419`, `1.5px solid #2C2C36`) detailing internships, research/AI projects, hackathons, and campus tech roles with `tabular-nums` dates, square accent impact bullets, and stack pills.
- **Mobile (`<900px`):** Collapses to single column; sticky index switches to a compact horizontal pill bar or hides cleanly.

### Section 6 — Selected Work / Projects (`data-band="light"` · `#F6F3EC`)
- **Header + Filter Bar:** Animated `layoutId` underline/pill filter tabs: `All`, `GenAI & RAG`, `Deep Learning`, `Voice & CV`.
- **Featured Project Cards (Alternating Editorial Case-Study Rows):**
  - Each row pairs a rich `16/10` visual preview frame (product UI mockup / architecture diagram / real screenshot) with index number (`01`–`04`), title, 1-line outcome statement, tech tags, and two actions: **`Quick View`** (opens smooth slide-over Case Study Drawer) + **`Full Case Study →`** (`/work/[slug]`).
  - **Featured Lineup:**
    1. `01` **AeroSense AI** — *Multimodal air-quality prediction using deep learning* (`Deep Learning`, `Time-Series`, `Multimodal Fusion`)
    2. `02` **MeetMind AI** — *RAG-based video and YouTube summarisation* (`GenAI & RAG`, `Embeddings`, `Vector Search`)
    3. `03` **CareSim AI** — *Conversational voice-based simulation* (`Voice & CV`, `Realtime Audio`, `LLM Agents`)
    4. `04` **Nivara AI** — *Complaint management and image classification* (`Deep Learning`, `Computer Vision`, `Full-Stack`)
- **Hover Effects:** Image/diagram scales subtly (`1.03`), card lifts `-3px`, subtle `5px 5px 0 0 var(--accent)` shadow appears, and corner arrow translates `(+3px, -3px)`.
- **Quick-View Drawer:** Slide-over sheet (desktop right / mobile bottom sheet) summarizing *Problem → Architecture Diagram → Key Technical Decisions → Live/Repo Links → Next Project* with `Escape` and backdrop close.

### Section 7 — Credentials & Campus (`data-band="dark"` · `#111115`)
- Clean 3-column bento/grid: **Education** (`VIT Chennai · B.Tech CSE (AI & ML)`), **Hackathons & Recognition**, **Certifications & Research**.

### Section 8 — Contact & Availability (`data-band="dark"` · `#09090B`)
- Centered high-impact headline: *"Let's build something intelligent."*
- Soft radial `--accent` atmosphere glow behind headline.
- Interactive actions:
  - Large underlined email with **one-click Copy-to-Clipboard** feedback (`Copied ✓` micro-interaction).
  - Direct CTA pills: `LinkedIn ↗`, `GitHub ↗`, `Résumé ↓`.
  - Clean toggleable or compact inline message form (optional in v1) so visitors can either mail directly or send a quick inquiry without leaving.

### Section 9 — Editorial Footer (`data-band="dark"` · `#070709`)
- Top 3-column compact index: *Navigation*, *Connect*, *Status* (live `Chennai, IN · HH:MM IST` clock updating every minute).
- Full-width **oversized cropped signature wordmark** spanning viewport width in muted ink (`opacity: 0.08 → 0.14` subtle hover glow), plus copyright and smooth `Back to top ↑` button.

---

## 4. Motion Choreography & Performance Budget

- **Global Wrapper:** `<MotionConfig reducedMotion="user">` around the app root.
- **Smooth Scroll:** Lenis desktop inertial scroll (disabled or native on touch devices to preserve OS momentum).
- **Target Budgets:**
  - LCP: `< 2.5s` (loader does not block SSR hero text; fonts self-hosted via `next/font`).
  - Zero layout shifts (`CLS < 0.05`) using explicit aspect ratios (`4/5`, `16/10`).
  - Zero non-composited animations: animate only `transform`, `opacity`, and `clip-path`.
  - Deferred telemetry / GitHub API calls wait `2000ms` after load (adopted from Ref C's bandwidth discipline).

---

## 5. Next Steps Upon Approval (Phase 2 Readiness Checklist)

Before initializing Next.js in Phase 2, please confirm:
1. **Your display name & monogram** (for the Hero, Navbar, Model Card, and Footer wordmark).
2. **Accent color choice:** `Signal Vermilion (#FF5A36)` *(recommended)*, `Cyber Mint (#7AF08A)`, or `Neural Indigo (#8B7CFF)`.
3. **Intro loader language sequence:** Keep `Hello → नमस्ते → வணக்கம் → Bonjour → こんにちは → مرحبا → Welcome.` or customize?
4. **Live inspection follow-up:** Once browser quota resets, would you like a quick live check of `ashimrudrapaul.com` and `atishaykasliwal.com` before scaffolding, or proceed directly with this blueprint?
5. **Project assets & real details:** Confirm graduation year, actual metrics/stats, GitHub/LinkedIn/email links, and whether you already have screenshots for AeroSense AI, MeetMind AI, CareSim AI, and Nivara AI.
