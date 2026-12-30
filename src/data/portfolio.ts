/**
 * CENTRALIZED PORTFOLIO DATA & CONFIGURATION
 * ------------------------------------------
 * Update personal details, links, graduation year, experience milestones,
 * and project write-ups here without editing any UI component layouts.
 *
 * Fields marked with [PLACEHOLDER] are provisional and intentionally avoid
 * fabricating employment history, metrics, or unverified awards.
 */

export type ProjectCategory =
  | "All"
  | "GenAI & RAG"
  | "Deep Learning"
  | "Voice & CV"
  | "Full Stack"
  | "Full Stack AI"
  | "Open Source";

export interface GreetingItem {
  text: string;
  lang: string;
  dir?: "ltr" | "rtl";
  holdMs: number;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillChip {
  name: string;
  code: string;
  highlight?: boolean;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: SkillChip[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  year?: string;
  status: string;
  summary: string;
  problem: string;
  approach: string;
  architectureSteps: string[];
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  displayUrl?: string;
  featured?: boolean;
  isOpenSource?: boolean;
  prBadge?: string;
  visualVariant:
    | "aerosense"
    | "meetmind"
    | "caresim"
    | "nivara"
    | "newspilot"
    | "bloodbond"
    | "gateway";
  accentNote: string;
}

export interface CredentialCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: {
    heading: string;
    detail: string;
    meta?: string;
  }[];
}

export const SITE_CONFIG = {
  // Identity
  firstName: "Sameer",
  lastName: "Senapati",
  fullName: "Sameer Senapati",
  monogram: "SS",
  wordmark: "SAMEER",
  roleLine: "AI & ML Engineer · Full-Stack Builder",
  institution: "VIT Chennai",
  degree: "B.Tech CSE (AI & ML)",
  graduationYear: "2027",
  location: "Vadodara, Gujarat, IN",
  timezone: "Asia/Kolkata",
  availability: "Open to AI/ML internships & collaborations",

  // Links
  email: "sameersenapati1709@gmail.com",
  githubUrl: "https://github.com/SameerSenapati17",
  linkedinUrl: "https://www.linkedin.com/in/sameer-senapati-759b0528a/",
  xUrl: "https://x.com/justsameer17",
  kaggleUrl: "https://www.kaggle.com/sameersenapati",
  resumeUrl: "/resume.pdf", // Drop your resume.pdf into /public/resume.pdf — everything is already wired up

  // SEO
  siteUrl: "", // Pending — set once production deployment domain is verified
  description:
    "Personal portfolio of Sameer Senapati — B.Tech CSE (AI & ML) student at VIT Chennai building applied AI systems, RAG pipelines, deep learning models, and full-stack AI products.",
};

/**
 * Globally representative multilingual intro greeting sequence.
 * Displays one greeting at a time with smooth typography transitions.
 * Balanced cadence (~4.0s total) so each greeting reads clearly without dragging.
 */
export const INTRO_GREETINGS: GreetingItem[] = [
  { text: "Hello", lang: "en", holdMs: 520 },
  { text: "Bonjour", lang: "fr", holdMs: 360 },
  { text: "Hola", lang: "es", holdMs: 350 },
  { text: "नमस्ते", lang: "hi", holdMs: 400 },
  { text: "Ciao", lang: "it", holdMs: 350 },
  { text: "こんにちは", lang: "ja", holdMs: 400 },
  { text: "Guten Tag", lang: "de", holdMs: 370 },
  { text: "你好", lang: "zh", holdMs: 390 },
  { text: "مرحباً", lang: "ar", dir: "rtl", holdMs: 400 },
  { text: "Olá", lang: "pt", holdMs: 500 },
];

export const HERO_STATS: StatItem[] = [
  { value: "04", label: "Featured AI Systems" },
  { value: "AI & ML", label: "Core Specialization" },
  { value: "Full-Stack", label: "Model-to-Product Scope" },
  { value: "VIT Chennai", label: "B.Tech CSE AI ML" },
];

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT",
  heading: "Building intelligent systems with AI.",
  lede: "I’m an AI & Machine Learning engineer focused on developing practical intelligent systems using generative AI, deep learning, and modern software engineering.",
  paragraphs: [
    "My work spans LLM-powered applications, retrieval pipelines, multimodal models, and full-stack development — bringing together different technologies to build useful, reliable AI solutions.",
    "Whether building RAG systems for long-form video, combining sensor and spatial data for environmental forecasting, or developing intuitive interfaces around AI models, I enjoy turning complex ideas into working applications.",
    "Currently pursuing Computer Science and Engineering (AI & ML) at VIT Chennai.",
  ],
  modelCard: {
    version: "v1.0",
    tagline: "AI & ML · Full-Stack",
    footerLeft: "VIT Chennai · CSE (AI & ML)",
    footerRight: "Class of 2027",
    specs: [
      { label: "Primary Focus", value: "AI Engineering & Applied GenAI" },
      { label: "Core Domains", value: "LLMs · RAG · Deep Learning · Voice AI" },
      { label: "Currently Exploring", value: "Multimodal Reasoning & Agentic Workflows" },
      { label: "Availability", value: "Internships · Entry-Level Roles · Collaborations" },
      { label: "Based in", value: "Vadodara, Gujarat, India (IST)" },
    ],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "01 — AI, GenAI & ML",
    subtitle: "Models, retrieval & perception",
    items: [
      { code: "PT", name: "PyTorch", highlight: true },
      { code: "TF", name: "TensorFlow", highlight: true },
      { code: "LM", name: "LLM Integration", highlight: true },
      { code: "RG", name: "RAG Pipelines", highlight: true },
      { code: "DL", name: "Deep Learning" },
      { code: "VS", name: "Vector Databases" },
      { code: "EM", name: "Embeddings" },
      { code: "CV", name: "Computer Vision" },
      { code: "VA", name: "Voice AI" },
      { code: "TSF", name: "Time-Series Forecasting" },
      { code: "SH", name: "SHAP & Model Explainability" },
    ],
  },
  {
    category: "02 — Languages & Backend",
    subtitle: "APIs, inference & pipelines",
    items: [
      { code: "PY", name: "Python", highlight: true },
      { code: "TS", name: "TypeScript" },
      { code: "JS", name: "JavaScript" },
      { code: "FA", name: "FastAPI" },
      { code: "ND", name: "Node.js" },
      { code: "SQ", name: "SQL" },
      { code: "AP", name: "API Development" },
    ],
  },
  {
    category: "03 — Frontend & Product",
    subtitle: "Interfaces & interaction design",
    items: [
      { code: "RE", name: "React" },
      { code: "NX", name: "Next.js", highlight: true },
      { code: "TW", name: "Tailwind CSS" },
      { code: "FM", name: "Framer Motion" },
      { code: "UI", name: "UI Development" },
    ],
  },
  {
    category: "04 — Data & Tooling",
    subtitle: "Storage, shipping & workflows",
    items: [
      { code: "PG", name: "PostgreSQL" },
      { code: "MG", name: "MongoDB" },
      { code: "RD", name: "Redis" },
      { code: "DK", name: "Docker" },
      { code: "GT", name: "Git & GitHub" },
      { code: "VC", name: "Vercel" },
    ],
  },
];

/**
 * Experience & Milestones [PLACEHOLDER CONTENT]
 * Replace with verified internships, research labs, club leadership,
 * and hackathon placements when ready. No fabricated employers included.
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-reducate",
    period: "December 2026 – Present",
    type: "Professional Experience",
    role: "Artificial Intelligence Intern",
    organization: "Reducate.ai",
    location: "Remote · Ahmedabad, India",
    summary:
      "Contributing to the development of interactive virtual labs across CodingPro, Coding Jr, and Pratham AI, building engaging digital environments that make technical and academic concepts accessible through hands-on learning.",
    highlights: [
      "Working across virtual lab development and product experiences, translating learning requirements into interactive, practical solutions.",
    ],
    stack: ["CodingPro", "Coding Jr", "Pratham AI", "Virtual Labs"],
  },
  {
    id: "exp-algoconnect",
    period: "March 2024",
    type: "Hackathon Achievement",
    role: "1st Place — AlgoConnect Hackathon",
    organization: "Bionary Club, Vellore Institute of Technology (VIT Chennai)",
    location: "Chennai, India",
    summary:
      "Won first place among 38 teams in a 24-hour hackathon with Team Buggi Coders.",
    highlights: [
      "Built BloodBond, a blood donation coordination platform featuring hospital discovery, emergency blood requests, inventory management, and Gemini API integration for AI-assisted blood availability estimation.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Gemini API"],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "GenAI & RAG",
  "Deep Learning",
  "Voice & CV",
  "Full Stack",
  "Full Stack AI",
  "Open Source",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "meetmind-ai",
    index: "01",
    title: "MeetMind AI",
    tagline: "RAG-based video and YouTube summarisation.",
    category: "GenAI & RAG",
    status: "Featured Case Study",
    featured: true,
    displayUrl: "github.com/SameerSenapati17/MeetMind-AI",
    summary:
      "An AI knowledge assistant that transforms lengthy videos and YouTube lectures into structured summaries, key takeaways, and grounded Q&A using Retrieval-Augmented Generation.",
    problem:
      "Long-form technical talks, recorded meetings, and educational YouTube videos bury actionable insights across hours of speech, making quick review and exact recall slow.",
    approach:
      "MeetMind AI extracts timestamped transcripts, chunks content semantically into a vector index, and pairs retrieval with an LLM synthesis layer so answers remain grounded in source context.",
    architectureSteps: [
      "Transcript ingestion from YouTube URLs or uploaded video/audio sources",
      "Timestamp-preserving semantic chunking & embedding generation",
      "Vector similarity retrieval powering grounded Q&A and citations",
      "Structured summary view with topic chapters and quick jump points",
    ],
    highlights: [
      "Retrieval-augmented workflow designed to reduce hallucination on long-form content.",
      "Structured summary synthesis paired with interactive question answering.",
      "Built with TypeScript and Python AI pipelines for responsive end-to-end UX.",
    ],
    stack: ["Python", "RAG", "LLMs", "Embeddings", "Vector Search", "TypeScript"],
    repoUrl: "https://github.com/SameerSenapati17/MeetMind-AI",
    liveUrl: "",
    visualVariant: "meetmind",
    accentNote: "RAG PIPELINE · VIDEO INTELLIGENCE",
  },
  {
    slug: "newspilot-ai",
    index: "02",
    title: "NewsPilot AI",
    tagline: "AI-powered news intelligence & automated summarization.",
    category: "GenAI & RAG",
    status: "Featured Case Study",
    featured: true,
    displayUrl: "github.com/SameerSenapati17/NewsPilot-AI",
    summary:
      "A Python-based AI news assistant designed to automate article discovery, structured summarization, and topic-focused briefings for faster reading.",
    problem:
      "Tracking fast-moving tech, AI, and world news across dozens of feeds leads to information overload and repetitive reading without clear synthesis.",
    approach:
      "NewsPilot AI pulls articles via automated Python workflows, extracts core context, and uses LLM prompting to generate concise, scannable digests organized by topic.",
    architectureSteps: [
      "Automated news ingestion and feed parsing in Python",
      "Article cleaning, deduplication, and topic categorization",
      "LLM-driven synthesis producing concise key takeaways",
      "Clean briefing output ready for rapid daily review",
    ],
    highlights: [
      "Public Python repository focused on AI-driven news automation workflows.",
      "Designed to condense multi-article noise into clear structured summaries.",
    ],
    stack: ["Python", "LLMs", "NLP", "Automation", "Summarization"],
    repoUrl: "https://github.com/SameerSenapati17/NewsPilot-AI",
    liveUrl: "",
    visualVariant: "newspilot",
    accentNote: "PYTHON · NEWS AUTOMATION",
  },
  {
    slug: "aerosense-ai",
    index: "03",
    title: "AeroSense AI",
    tagline: "Multi-modal air quality prediction with Explainable AI.",
    category: "Deep Learning",
    status: "Featured Case Study",
    featured: true,
    displayUrl: "github.com/SameerSenapati17/AeroSense-AI",
    summary:
      "A research-grade SaaS platform for multi-modal air quality prediction using CNN + LSTM networks, complete with an integrated Explainable AI (XAI) suite (Grad-CAM, SHAP, and LIME).",
    problem:
      "Single-modality air-quality trackers struggle when weather dynamics and sensor patterns shift rapidly, and black-box models offer little transparency into why a forecast spiked.",
    approach:
      "AeroSense AI fuses multimodal signals through a CNN + LSTM architecture and pairs predictions with Grad-CAM, SHAP, and LIME explanations inside a full-stack monitoring platform.",
    architectureSteps: [
      "Ingest & align multimodal environmental streams (imagery + temporal series)",
      "CNN + LSTM fusion network producing multi-horizon air-quality predictions",
      "Explainability layer surfacing Grad-CAM heatmaps, SHAP values & LIME insights",
      "Research-grade SaaS dashboard for interactive inspection and trend tracking",
    ],
    highlights: [
      "Combines CNN spatial feature extraction with LSTM temporal sequence modeling.",
      "Integrated XAI suite featuring Grad-CAM, SHAP, and LIME interpretability.",
      "Clean separation between ML inference pipeline and SaaS web interface.",
    ],
    stack: ["Python", "PyTorch", "CNN + LSTM", "Grad-CAM", "SHAP", "LIME"],
    repoUrl: "https://github.com/SameerSenapati17/AeroSense-AI",
    liveUrl: "",
    visualVariant: "aerosense",
    accentNote: "CNN+LSTM · EXPLAINABLE AI",
  },
  {
    slug: "caresim-ai",
    index: "04",
    title: "CareSim AI",
    tagline: "Conversational voice-based simulation.",
    category: "Voice & CV",
    status: "Featured Case Study",
    featured: true,
    summary:
      "An interactive voice-driven simulation experience leveraging conversational AI to model realistic dialogue turns, responsive personas, and guided scenario practice.",
    problem:
      "Text-only practice tools rarely capture the pacing, tone, and spontaneous turn-taking required in real-world conversational scenarios.",
    approach:
      "CareSim AI integrates speech-to-text, structured persona prompting, and voice synthesis into a low-friction conversational loop with session review and transcript feedback.",
    architectureSteps: [
      "Voice input capture with speech-to-text transcription",
      "Persona-constrained conversational LLM managing scenario state",
      "Natural voice output synthesis for real-time dialogue flow",
      "Post-session transcript view for reflection and structured feedback",
    ],
    highlights: [
      "Designed around fluid voice turn-taking rather than rigid menu trees.",
      "Modular simulation prompt framework supporting customizable scenarios.",
    ],
    stack: ["Voice AI", "LLMs", "Speech-to-Text", "TTS", "TypeScript", "Next.js"],
    liveUrl: "",
    visualVariant: "caresim",
    accentNote: "CONVERSATIONAL AUDIO · SIMULATION",
  },
  {
    slug: "nivara-ai",
    index: "05",
    title: "Nivara AI",
    tagline: "AI-powered society maintenance & multimodal complaint triage.",
    category: "Full Stack AI",
    status: "More Project",
    featured: false,
    displayUrl: "github.com/SameerSenapati17/Nivara-AI",
    summary:
      "AI-powered society maintenance platform featuring multimodal complaint triage, computer vision classification, Grad-CAM explainability, and human-in-the-loop operations.",
    problem:
      "Residential and civic complaint portals receive unstructured text and raw photo uploads, causing slow manual sorting, misrouted tickets, and poor visibility into resolution status.",
    approach:
      "Nivara AI classifies uploaded complaint imagery alongside structured report metadata, surfacing Grad-CAM visual explanations while keeping human operators in the loop for final triage.",
    architectureSteps: [
      "Resident submits complaint description alongside photo evidence",
      "Multimodal computer vision classifier tags issue category automatically",
      "Grad-CAM explainability highlights the image region driving classification",
      "Human-in-the-loop operations dashboard routes & tracks ticket resolution",
    ],
    highlights: [
      "Combines computer vision classification with Grad-CAM explainability.",
      "Human-in-the-loop review workflow built for practical society maintenance.",
      "Full-stack complaint lifecycle tracking from submission to resolution.",
    ],
    stack: ["Computer Vision", "Grad-CAM", "Multimodal AI", "Python", "FastAPI", "React"],
    repoUrl: "https://github.com/SameerSenapati17/Nivara-AI",
    liveUrl: "",
    visualVariant: "nivara",
    accentNote: "MULTIMODAL TRIAGE · GRAD-CAM",
  },
  {
    slug: "bloodbond",
    index: "06",
    title: "BloodBond",
    tagline: "Blood donation coordination & donor management platform.",
    category: "Full Stack",
    status: "More Project",
    featured: false,
    displayUrl: "github.com/SameerSenapati17/BloodBond",
    summary:
      "A full-stack blood donation coordination platform built during the AlgoConnect hackathon. BloodBond connects donors, recipients, and hospitals through intelligent blood search, emergency requests, location-based hospital discovery, and AI-assisted blood availability estimation using Gemini API.",
    problem:
      "Finding compatible blood donors quickly during emergencies is often slowed down by fragmented communication and lack of organized availability tracking.",
    approach:
      "BloodBond centralizes donor registration, request tracking, and blood-group filtering into a responsive web workflow for faster response times.",
    architectureSteps: [
      "Structured donor & request submission forms with blood group metadata",
      "Searchable availability & urgent request matching workflow",
      "Clean dashboard for tracking donation requests and contact status",
      "Responsive interface built for quick access across desktop and mobile",
    ],
    highlights: [
      "Focused on practical full-stack coordination for real-world healthcare impact.",
      "Direct repository available on GitHub.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Gemini API", "Authentication", "Location APIs"],
    repoUrl: "https://github.com/SameerSenapati17/BloodBond",
    liveUrl: "",
    visualVariant: "bloodbond",
    accentNote: "FULL STACK · HEALTHCARE APP",
  },
  {
    slug: "free-ai-gateway",
    index: "07",
    title: "Free-AI Gateway",
    tagline: "Open source contribution — Python SDK & LangChain integration guide.",
    category: "Open Source",
    year: "2026",
    status: "Open Source Contribution",
    featured: false,
    isOpenSource: true,
    prBadge: "PR #26 · Closes #19",
    displayUrl: "github.com/SameerSenapati17/free-ai-gateway",
    summary:
      "Contributed a complete Python & LangChain walkthrough example (examples/python-langchain/) to zaber-dev/free-ai-gateway demonstrating OpenAI Python SDK setup, streaming, and capability-based routing.",
    problem:
      "Many AI engineers and data scientists work primarily in Python with frameworks like LangChain and the official OpenAI SDK, and needed a clear reference example for routing requests through Free-AI Gateway.",
    approach:
      "Created examples/python-langchain/ with requirements.txt, main.py, and step-by-step README.md, using base_url=\"http://localhost:3000/v1\", auto:text and auto:reasoning aliases, and LangChain ChatOpenAI streaming—then linked it in the root README.md and LEARN.md.",
    architectureSteps: [
      "Created examples/python-langchain/ directory with requirements.txt (openai, langchain-openai, python-dotenv)",
      "Implemented main.py using OpenAI Python SDK pointed at http://localhost:3000/v1",
      "Demonstrated capability-based routing with auto:text and auto:reasoning aliases",
      "Added LangChain ChatOpenAI streaming chain and updated README.md & LEARN.md",
    ],
    highlights: [
      "Open Source PR #26 closing Issue #19 (docs: Add Python client example and LangChain / LlamaIndex integration guide).",
      "Validation passed: Python syntax check, git diff --cached --check, npm run build, and local gateway startup verification.",
      "Successfully connected Python client to local gateway (HTTP 503 expected with no local provider keys); zero secrets included.",
    ],
    stack: ["Python", "OpenAI SDK", "LangChain", "Streaming", "Open Source", "Docs"],
    repoUrl: "https://github.com/SameerSenapati17/free-ai-gateway",
    liveUrl: "https://github.com/zaber-dev/free-ai-gateway/pull/26",
    visualVariant: "gateway",
    accentNote: "OPEN SOURCE · PR #26 · ISSUE #19",
  },
];

export const CREDENTIALS: CredentialCard[] = [
  {
    id: "edu",
    eyebrow: "EDUCATION",
    title: "Academic Foundation",
    subtitle: "Vellore Institute of Technology",
    items: [
      {
        heading: "B.Tech — Computer Science and Engineering",
        detail: "Specialisation in Artificial Intelligence & Machine Learning",
        meta: "VIT Chennai, Chennai, India · Expected Graduation: 2027",
      },
      {
        heading: "Core Areas of Study",
        detail:
          "Machine Learning, Deep Learning, Data Structures and Algorithms, Natural Language Processing, Database Management Systems, and Software Engineering.",
      },
    ],
  },
  {
    id: "recognition",
    eyebrow: "RECOGNITION",
    title: "Hackathons & Recognition",
    subtitle: "Competitions & academic qualification",
    items: [
      {
        heading: "AlgoConnect",
        detail: "1st Place",
        meta: "Technical Competition",
      },
      {
        heading: "Innovate for Impact",
        detail: "3rd Place",
        meta: "Technical Competition",
      },
      {
        heading: "NTSE",
        detail: "NTSE Stage 1 qualification",
        meta: "Academic Recognition",
      },
    ],
  },
  {
    id: "certs",
    eyebrow: "CERTIFICATIONS",
    title: "Verified Credentials",
    subtitle: "IBM · Oracle · NPTEL",
    items: [
      {
        heading: "Generative AI certification",
        detail: "IBM",
      },
      {
        heading: "Agentic AI Foundations",
        detail: "Oracle",
      },
      {
        heading: "Conservation Economics",
        detail: "NPTEL · IIT Kanpur",
      },
    ],
  },
];
