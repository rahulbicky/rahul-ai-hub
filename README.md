# Rahul Kumar — AI/ML Engineer Portfolio

A modern, futuristic AI/ML Engineer portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Ask Rahul AI** (a RAG-powered recruiter-facing assistant backed by Groq streaming).

---

## Features

- **Futuristic Black & Neon-Orange Design (`#080808` / `#FF7900`)**: Glassmorphic UI, flowing 3D perspective particle-wave canvas, animated neural network brain, and a blended upper-body portrait with a glowing halo.
- **Portfolio Sections**:
  - **Hero** (`#home`) with quick project navigation and verified GitHub / LinkedIn links.
  - **About Me** (`#about`) highlighting AI/ML, Deep Learning, NLP, Generative AI, and Cloud Computing interests alongside IIIT Lucknow overview.
  - **Technical Skills** (`#skills`) organized by domain with technology icons.
  - **Featured Projects** (`#projects`) showcasing **FutureBox**, **Multi AI Research Assistant**, and **ManasBot** with an interactive Detailed Project View modal.
  - **Research** (`#research`) supporting ongoing exploration, experiments, and publications.
  - **Education** (`#education`) animated academic timeline featuring M.Sc. in AI & ML (IIIT Lucknow) and B.Sc. in Mathematics.
  - **Contact** (`#contact`) with direct Email, GitHub, LinkedIn, and a validated contact form.
- **Ask Rahul AI**:
  - Floating glassmorphic chat assistant with mobile full-screen mode.
  - Lightweight hybrid RAG pipeline (`src/lib/ai/retriever.ts`) built directly from `src/data/*`.
  - Real-time SSE token streaming via Groq (`openai/gpt-oss-120b`), adaptive word-by-word rendering, live stage indicators, Stop / Continue / Regenerate / Retry / Copy controls, safe GFM Markdown (`skipHtml`), Zod validation, and rate limiting.
  - Honest knowledge-base fallback when the LLM API is unconfigured or unavailable.
- **SEO & Accessibility**: Custom `icon.svg`, dynamic `opengraph-image`, `sitemap.xml`, `robots.txt`, keyboard navigation, and `prefers-reduced-motion` support.

---

## Architecture

```text
src/
├── app/
│   ├── api/chat/route.ts       # Validated, rate-limited SSE chat endpoint
│   ├── globals.css             # Theme tokens, glassmorphism & cursor animation
│   ├── icon.svg                # Branded RK favicon
│   ├── layout.tsx              # Metadata, OpenGraph, Twitter & MotionProvider
│   ├── opengraph-image.tsx     # Dynamic OG social preview image
│   ├── page.tsx                # Main portfolio page
│   ├── robots.ts               # Search crawler rules
│   └── sitemap.ts              # XML sitemap
├── components/
│   ├── chat/AskRahulAI.tsx     # Floating AI assistant with streaming UI
│   ├── layout/                 # Navbar & Footer
│   ├── motion/                 # Reduced-motion-aware wrappers
│   ├── sections/               # Hero, About, Skills, Projects, Research, Education, Resume, Contact
│   ├── ui/                     # Container, SectionHeading, PortfolioIcon, SocialIcons
│   └── visuals/                # ParticleWaveBackground & NeuralBrain
├── data/                       # Single-source configurable portfolio data
│   ├── about.ts
│   ├── education.ts
│   ├── projects.ts
│   ├── research.ts
│   ├── site.ts
│   └── skills.ts
└── lib/ai/                     # RAG knowledge base, retriever, prompts, rate limiter, Groq provider
```

For full details on the AI assistant, RAG pipeline, and security mechanisms, see [docs/ask-rahul-ai.md](docs/ask-rahul-ai.md).

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set your server-side Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-120b
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npx tsc --noEmit   # TypeScript type checks
npm run lint       # ESLint checks
npm run build      # Production build
```
