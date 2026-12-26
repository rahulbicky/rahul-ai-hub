# Rahul AI Hub — AI/ML Engineer Platform & Academic Website

Rahul AI Hub is an AI-powered personal engineering platform that combines a professional portfolio, academic research website, intelligent recruiter assistant, AI resume matcher, interactive knowledge graph, and an AI experimentation playground.

Built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Groq-powered LLM integration**, the platform demonstrates practical expertise in full-stack development, Agentic AI, RAG, reinforcement learning, API security, and production deployment for **Rahul Kumar** (M.Sc. in Artificial Intelligence & Machine Learning, IIIT Lucknow).

---

## Platform Routes & Features

| Route | Purpose |
| :--- | :--- |
| `/` | **Main Portfolio:** Hero with IIIT Lucknow identity, Featured Flagship Projects (`Multi-Agent AI Research Assistant`, `ManasBot`, `FutureBox`), Technical Skills, Teaching Experience, GitHub & LeetCode activity, About, Education, Résumé preview/download, and Contact (with one-click Copy Email). |
| `/recruiter` | **Recruiter Hub:** Scannable overview of verified qualifications, Teaching Assistantship, categorized skills, project evidence, résumé access, and AI Resume Matcher launcher. |
| `/recruiter/match` | **AI Resume Matcher:** Paste a job description to get an evidence-based comparison (matching skills, supporting project case studies, qualifications, and unverified requirements) powered by Groq (`POST /api/recruiter/match`) with deterministic fallback. |
| `/playground` | **AI Playground:** 7 interactive AI/ML experiments — Sentiment Analysis, Claim Verification, RAG Simulator, Multi-Agent Workflow (educational simulation), Browser-Local Q-Learning Gridworld, AI Text Summarizer, and Prompt Engineering Lab (`POST /api/playground`). |
| `/lab` | **AI Research Lab:** Core AI/ML research domains, completed & verified benchmark comparison tables (`Experiment A/B/C`), LangGraph/FAISS/claim-verification methodology, and clearly separated ongoing/planned directions. |
| `/explore` | **Interactive Knowledge Graph:** Visual SVG node-link graph + accessible text list connecting verified research, capabilities, skill domains, and projects. |
| `/projects/[slug]` | **Project Case Studies:** Interactive architecture diagrams, screenshot galleries, system card strips, challenges & solutions, verified results, and GitHub/live demo links. |
| `/profile` & sub-routes | **Personal Academic Website:** Light/dark themed academic homepage (`/profile`) plus `/profile/about`, `/profile/research`, `/profile/projects`, `/profile/blogs`, `/profile/gallery`, and `/profile/contact` with QR visiting card, vCard download, and internal search. |

### Cross-Platform Capabilities
- **Ask Rahul AI:** Lazy-loaded floating assistant with **Recruiter** and **Technical** modes, hybrid RAG retrieval (`src/lib/ai/retriever.ts`), Groq SSE token streaming, browser-local history, optional voice input, scroll-chaining protection, and deterministic fallbacks.
- **Global Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-accessible quick navigation across all portfolio pages, case studies, résumé PDF, and Ask Rahul AI.
- **SEO & Discoverability:** Dynamic `opengraph-image`, `icon.svg`, `sitemap.xml`, `robots.txt` (disallowing `/api/` and `/profile/admin`), `Person` / `ProfilePage` / `BreadcrumbList` JSON-LD, and Google Search Console verification.
- **Security & Caching:** Server-side Groq API keys only, Zod input/output validation, `16 KB` body size caps, IP rate limiting (Upstash Redis with in-memory fallback), `Strict-Transport-Security`, `Content-Security-Policy-Report-Only`, Markdown URL sanitization, and `no-cache, must-revalidate` for `/resume/*`.

---

## Architecture Overview

```text
src/
├── app/
│   ├── api/chat/route.ts               # Streaming Ask Rahul AI endpoint
│   ├── api/playground/route.ts         # Validated AI Playground endpoint
│   ├── api/recruiter/match/route.ts    # Structured JSON JD Matcher endpoint
│   ├── explore/page.tsx                # Interactive Knowledge Graph
│   ├── lab/page.tsx                    # AI Research Lab & benchmarks
│   ├── playground/page.tsx             # 7-experiment AI Playground
│   ├── profile/                        # Academic website (/profile/*)
│   ├── projects/[slug]/page.tsx        # Dynamic project case studies
│   ├── recruiter/                      # Recruiter Hub & AI Resume Matcher
│   ├── robots.ts & sitemap.ts          # SEO crawler & sitemap config
│   └── page.tsx                        # Main portfolio homepage (/)
├── components/
│   ├── chat/                           # AskRahulAI launcher & lazy AskRahulAIDrawer
│   ├── explore/                        # KnowledgeGraphClient & lazy loader
│   ├── layout/                         # Navbar, PlatformHeader, Footer, CommandPalette
│   ├── playground/                     # 7 interactive AI/ML experiment modules
│   ├── profile/                        # AcademicNavbar, AcademicFooter, SocialIconRow, Theme
│   ├── projects/                       # ArchitectureDiagram & ScreenshotGallery
│   ├── recruiter/                      # ResumeMatcherClient & RecruiterResumeActions
│   ├── sections/                       # Main portfolio sections
│   └── ui/                             # Breadcrumbs, ResumeModal, CollegeLogo, SocialIcons
├── data/                               # Centralized verified data (site, projects, skills, etc.)
└── lib/
    ├── ai/                             # Knowledge base, retriever, prompt, groq-json, rate-limit
    ├── coding-stats.ts                 # Cached GitHub & LeetCode server fetchers
    └── site-url.ts                     # Canonical site URL helper
```

For AI assistant architecture details, see [docs/ask-rahul-ai.md](docs/ask-rahul-ai.md). For editing academic website content, see [ACADEMIC_WEBSITE_GUIDE.md](ACADEMIC_WEBSITE_GUIDE.md).

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set your server-side credentials:
   ```env
   NEXT_PUBLIC_SITE_URL=https://rahul-ai-hub.vercel.app
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-120b

   # Optional: Distributed rate limiting across serverless instances
   UPSTASH_REDIS_REST_URL=
   UPSTASH_REDIS_REST_TOKEN=

   # Optional: Semantic embeddings for hybrid RAG
   EMBEDDING_API_KEY=
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npx tsc --noEmit        # TypeScript type checks
npm run lint            # ESLint checks
npm test                # Automated regression tests (node:test)
npm run build           # Production build
npm audit --omit=dev    # Production dependency vulnerability audit
```
