import type { ProjectItem } from "@/types/portfolio";

export const allProjects: ProjectItem[] = [
  {
    id: "multi-ai-research-assistant",
    title: "Multi-Agent AI Research Assistant",
    icon: "brain",
    tagline: "LangGraph Multi-Agent Research & Claim-Verified RAG Platform",
    badge: "Flagship Project",
    category: "ai-agents",
    isFlagship: true,
    isFeatured: true,
    description:
      "Multi-agent AI research platform using LangGraph StateGraph routing, per-thread FAISS PDF RAG, neuro-symbolic claim verification, a dedicated Research Workspace & Notebook, and a contextual follow-up chat window.",
    businessUseCase:
      "Built for researchers, students, and engineers who need to analyze academic papers, compare methodologies, verify factual claims against sources, and clarify complex sections without losing context.",
    problemStatement:
      "General LLM interfaces lack persistent document grounding, frequently fabricate citations or statistics, and force researchers to switch tools when reading papers, verifying claims, and asking follow-up questions.",
    proposedSolution:
      "A deterministic LangGraph supervisor routing queries across General, Research, RAG, Coding, and parallel Collaborative agents, paired with server-side isolated FAISS RAG, hybrid claim verification, a Research Notebook, and an Ask Doubt follow-up drawer.",
    architectureSummary:
      "React 18 + TypeScript + Tailwind frontend streaming SSE from a 10-router FastAPI backend; LangGraph StateGraph supervisor with SQLite (WAL) checkpointer, per-(user, thread) FAISS indexes (all-MiniLM-L6-v2), MCP tool calling, and arXiv/OpenAlex/Semantic Scholar/DuckDuckGo feeds.",
    frontendImplementation:
      "React 18 + TypeScript + Vite + Tailwind CSS workspace with Zustand state, AbortSignal SSE client, Research Notebook split-editor with text-selection toolbar, and a dedicated contextual Ask Doubt follow-up drawer.",
    backendImplementation:
      "FastAPI + Uvicorn backend with 10 modular routers, sse-starlette streaming, Pydantic validation, optional Bearer HMAC-SHA256 authentication, workspace isolation, sliding-window rate limiting, and non-blocking iterate_in_threadpool SSE.",
    aiIntegration:
      "LangGraph StateGraph supervisor routing across Research, RAG, Coding, General, and Collaborative specialists; ChatGroq fallback chain (openai/gpt-oss-20b -> openai/gpt-oss-120b -> qwen/qwen3.8-27b); MCP tool calling; and hybrid neuro-symbolic claim verification.",
    databaseArchitecture:
      "SQLite (WAL mode + RLock) storing LangGraph checkpoints, users, saved papers, research notes, and doubt threads, paired with server-side isolated per-(user, thread) FAISS vector stores using HuggingFace all-MiniLM-L6-v2 embeddings.",
    aiCapabilities: [
      "LangGraph StateGraph supervisor & parallel multi-agent collaboration (RAG + Research + Coding + Verifier)",
      "Hybrid neuro-symbolic claim verification & hallucination mitigation (URL/number grounding checks)",
      "Per-(user, thread) FAISS semantic PDF retrieval + live arXiv, OpenAlex, Semantic Scholar, and DuckDuckGo feeds",
    ],
    keyFeatures: [
      "Dedicated follow-up chat window (Ask Doubt) preserving active response and document context",
      "8-tool Research Workspace & Notebook with PDF/DOCX/Markdown export and text-selection actions",
      "Optional Bearer HMAC-SHA256 auth, workspace isolation, MCP tool calling, and token-by-token SSE streaming",
    ],
    challenges: [
      "Preventing cross-user or cross-thread FAISS retrieval leakage during agent tool calls",
      "Stopping LLMs from self-approving fabricated URLs or ungrounded numerical claims",
    ],
    implementedSolutions: [
      "Bound user_id and thread_id server-side using LangGraph InjectedState + InjectedToolArg, hidden from LLM tool schemas",
      "Implemented deterministic URL/number grounding in core/verification.py to downgrade unsupported claims and strip fabricated citations",
    ],
    verifiedResults: [
      "FAISS RAG Evaluation (Experiment A): Avg Fact Recall improved from 0.1250 to 0.7500 while reducing total tokens from 4,628 to 2,367",
      "Claim Verification (Experiment B): Achieved 0.9375 hallucination removal rate, 1.0000 citation precision, and reduced unsupported numerical claims from 7 to 0",
      "Multi-Agent Collaboration (Experiment C): Improved Avg Doc Fact Recall from 0.1667 to 1.0000 and Citation Presence from 0.0000 to 1.0000",
    ],
    futureImprovements: [
      "Collaborative shared research workspaces across multiple team accounts (Proposed)",
      "Automated latency optimization for multi-agent collaborative calls under strict TPM limits (Proposed)",
    ],
    architectureDiagram: {
      subtitle:
        "Click any component to explore the LangGraph StateGraph, FAISS RAG, claim verifier, and follow-up chat pipeline.",
      nodes: [
        {
          id: "ra-ui",
          label: "React + TypeScript UI",
          layer: "Client",
          role: "Streaming Workspace, Notebook & Ask Doubt Drawer",
          details:
            "React 18 + Zustand + SSE client supporting stop/regenerate, 8-tool Research Workspace, Research Notebook, and contextual follow-up clarification window.",
          status: "implemented",
        },
        {
          id: "ra-api",
          label: "FastAPI + Auth & Isolation",
          layer: "API & Auth",
          role: "10 Modular Routers, HMAC-SHA256 Auth & Rate Limiting",
          details:
            "FastAPI backend with sliding-window rate limiting, Bearer HMAC-SHA256 auth, workspace ownership checks, and non-blocking SSE routers.",
          status: "implemented",
        },
        {
          id: "ra-graph",
          label: "LangGraph StateGraph",
          layer: "AI & Orchestration",
          role: "Deterministic Supervisor & Collaborative Routing",
          details:
            "Routes queries across General, Research, RAG, Coding, and parallel Collaborative specialists with MCP tool calling.",
          status: "implemented",
        },
        {
          id: "ra-llm",
          label: "ChatGroq + Claim Verifier",
          layer: "AI & Orchestration",
          role: "Streaming LLM & Hallucination Mitigation",
          details:
            "Streams token-by-token via Groq models while core/verification.py audits URLs, numbers, and factual claims against retrieved evidence.",
          status: "implemented",
        },
        {
          id: "ra-rag",
          label: "FAISS RAG + Academic Feeds",
          layer: "Data & Infra",
          role: "Per-Thread Vector Search & Live Research Feeds",
          details:
            "Server-isolated per-(user, thread) FAISS indexes with HuggingFace all-MiniLM-L6-v2 embeddings combined with DuckDuckGo, arXiv, OpenAlex, and Semantic Scholar.",
          status: "implemented",
        },
        {
          id: "ra-db",
          label: "SQLite Checkpointer (WAL)",
          layer: "Data & Infra",
          role: "Persistent Multi-User State & Research Library",
          details:
            "SQLite (WAL + RLock) storing LangGraph conversation checkpoints, research notes, saved papers, and follow-up doubt threads.",
          status: "implemented",
        },
      ],
    },
    tags: [
      "Python",
      "LangGraph",
      "ChatGroq",
      "FAISS",
      "HuggingFace",
      "MCP",
      "FastAPI",
      "React",
      "TypeScript",
    ],
    screenshots: [
      {
        src: "/images/projects/research-assistant-chat.png",
        alt: "Multi-Agent AI Research Assistant Chat Interface",
        caption: "Streaming Multi-Agent Research Workspace",
      },
      {
        src: "/images/projects/research-assistant-followup.png",
        alt: "Contextual Follow-Up Doubt Window",
        caption: "Dedicated Follow-Up Chat Window for Clarifying Long Responses",
      },
    ],
    repoUrl: "https://github.com/rahulbicky/multi-agent-AI-research-assistant",
    demoUrl: null,
  },
  {
    id: "manasbot",
    title: "ManasBot",
    icon: "bot",
    tagline: "Multi-Tenant AI Knowledge Assistant & Customer Support Platform",
    badge: "Flagship Project",
    category: "ai-agents",
    isFlagship: true,
    isFeatured: true,
    description:
      "Multi-tenant B2B SaaS chatbot platform enabling businesses to ingest private documents and URLs into tenant-isolated pgvector stores and deploy FAQ-grounded customer support widgets.",
    businessUseCase:
      "Designed for online stores, SaaS teams, service businesses, and agencies that need 24/7 document-grounded customer support, multilingual query handling, and automated lead capture across multiple client tenants.",
    problemStatement:
      "Support teams spend hours answering repetitive policy and pricing questions while generic chatbots hallucinate business details, leak context across clients, or require expensive cloud vector subscriptions.",
    proposedSolution:
      "A multi-tenant FastAPI + PostgreSQL (pgvector) platform combining tenant-isolated RAG, Groq-hosted LLM intent classification across English, Hindi, and Hinglish, and dual Super Admin / Client Admin portals.",
    architectureSummary:
      "FastAPI backend with SQLAlchemy & row-level tenant isolation in PostgreSQL + pgvector (HNSW cosine index), local FastEmbed ONNX embeddings (multilingual-e5-small), LangChain/LangGraph orchestration over Groq LLMs, and APScheduler 6-hourly URL re-scraping.",
    frontendImplementation:
      "Single-script embeddable floating chat widget with typing indicator, markdown formatting, and clickable source match badges, paired with Client Admin (/client/) and Super Admin (/admin/) portals.",
    backendImplementation:
      "Modular FastAPI REST backend with SlowAPI rate limiting, JWT role-based access control (super_admin, admin, support, viewer), tenant API tokens (X-Auth-Token), Fernet AES-128 encryption at rest, SMTP lead/incident alerts, and 6-hourly APScheduler URL re-scraping.",
    aiIntegration:
      "LangChain & LangGraph orchestration over Groq-hosted LLMs (LLaMA 3.1 / fallback chain) paired with local CPU FastEmbed ONNX embeddings (intfloat/multilingual-e5-small, 384 dims) for multilingual English, Hindi, and Hinglish intent classification and grounded responses.",
    databaseArchitecture:
      "PostgreSQL with pgvector extension and HNSW cosine distance index (vector_cosine_ops); strict row-level tenant_id scoping across documents, 600-char vector chunks, encrypted chat logs, and captured leads.",
    aiCapabilities: [
      "Intent classification & FAQ-grounded responses across English, Hindi, and Hinglish",
      "Local FastEmbed (multilingual-e5-small) 384-d embeddings with pgvector HNSW search",
      "Anti-hallucination guardrails with source citations and match scores",
    ],
    adminCapabilities: [
      "Super Admin Portal for tenant onboarding, subscription tier quotas, and RBAC",
      "Client Admin Portal for document/URL ingestion, FAQ management, lead pipeline, and CSV/Excel chat export",
      "JWT role-based access control, tenant API keys, and SMTP email alerts",
    ],
    keyFeatures: [
      "Strict row-level tenant isolation in PostgreSQL + pgvector",
      "Multi-format ingestion (PDF, DOCX, XLSX, CSV, TXT) + 6-hourly web re-scraping",
      "JWT RBAC, Fernet message encryption, SlowAPI rate limiting, and single-script widget embed",
    ],
    challenges: [
      "Preventing cross-tenant vector retrieval leakage in shared PostgreSQL storage",
      "Supporting multilingual English/Hindi/Hinglish queries without external embedding API latency",
    ],
    implementedSolutions: [
      "Enforced tenant_id filtering at the SQLAlchemy query and pgvector index retrieval layer",
      "Integrated local CPU-based FastEmbed ONNX (multilingual-e5-small) eliminating external embedding network latency",
    ],
    verifiedResults: [
      "Implemented strict row-level tenant isolation across PostgreSQL tables and pgvector HNSW queries",
      "Built dual Super Admin and Client Admin portals with automated lead detection and CSV/Excel chat export",
      "Deployed local 384-d FastEmbed ONNX embeddings and 6-hourly APScheduler URL re-scraping with zero external embedding API costs",
    ],
    futureImprovements: [
      "Automated tenant analytics & conversation quality scoring dashboards (Proposed)",
      "Webhook integrations for external CRM lead syncing (Proposed)",
    ],
    architectureDiagram: {
      subtitle:
        "Click any component to inspect ManasBot's multi-tenant RAG and admin architecture.",
      nodes: [
        {
          id: "mb-frontend",
          label: "Widget & Admin Portals",
          layer: "Client",
          role: "Embeddable Chat Widget, Client Portal & Super Admin UI",
          details:
            "Single-script website chat widget with markdown & source badges, plus Client Admin (/client/) and Super Admin (/admin/) dashboards.",
          status: "implemented",
        },
        {
          id: "mb-auth",
          label: "JWT RBAC & API Keys",
          layer: "API & Auth",
          role: "Tenant & Employee Security Layer",
          details:
            "JWT authentication with role-based access control, tenant X-Auth-Token validation, SlowAPI rate limiting, and Fernet AES-128 encryption.",
          status: "implemented",
        },
        {
          id: "mb-fastapi",
          label: "FastAPI Backend",
          layer: "API & Auth",
          role: "Core REST API, Ingestion & Scheduler",
          details:
            "Handles chat orchestration, multi-format document ingestion (PDF/DOCX/XLSX/CSV/TXT), lead capture SMTP alerts, and 6-hourly APScheduler re-scraping.",
          status: "implemented",
        },
        {
          id: "mb-ai",
          label: "Groq LLM + LangChain",
          layer: "AI & Orchestration",
          role: "Multilingual Intent & Grounded Generation",
          details:
            "Groq-hosted LLaMA 3.1 / fallback LLM chain via LangChain & LangGraph for English, Hindi, and Hinglish responses with anti-hallucination guardrails.",
          status: "implemented",
        },
        {
          id: "mb-embed",
          label: "FastEmbed + RAG Pipeline",
          layer: "AI & Orchestration",
          role: "Local ONNX 384-d Semantic Retrieval",
          details:
            "Recursive 600-char chunking embedded locally on CPU using intfloat/multilingual-e5-small with zero external embedding API costs.",
          status: "implemented",
        },
        {
          id: "mb-db",
          label: "PostgreSQL + pgvector",
          layer: "Data & Infra",
          role: "Tenant-Isolated Relational & Vector Store",
          details:
            "HNSW cosine distance index scoped strictly by tenant_id for documents, vector chunks, encrypted chat logs, and leads.",
          status: "implemented",
        },
      ],
    },
    tags: [
      "Python",
      "FastAPI",
      "LangChain",
      "Groq (LLaMA 3.1)",
      "PostgreSQL",
      "pgvector",
      "SQLAlchemy",
      "JWT RBAC",
    ],
    screenshots: [
      {
        src: "/images/projects/manasbot-dashboard.png",
        alt: "ManasBot Client Admin Dashboard",
        caption: "Client Admin Portal — Tenant Analytics & Knowledge Management",
      },
      {
        src: "/images/projects/manasbot-chat.png",
        alt: "ManasBot Floating Chat Widget",
        caption: "Embeddable AI Support Widget with Grounded Responses",
      },
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: "futurebox",
    title: "FutureBox",
    icon: "cloud",
    tagline: "Cloud-Based Digital Time Capsule",
    badge: "Featured Project",
    category: "fullstack-cloud",
    isFlagship: false,
    isFeatured: true,
    description:
      "Full-stack cloud digital time capsule platform that seals personal letters, milestones, and attachments with server-side UTC time-locking until a chosen future timestamp.",
    problemStatement:
      "Standard cloud drives lack temporal access control, while client-side countdown apps can be bypassed simply by changing the browser or system clock.",
    proposedSolution:
      "A Flask + React full-stack application enforcing server-side UTC time-locking: while locked, the backend omits private message bodies and blocks attachment downloads until the server UTC clock reaches unlock_at.",
    architectureSummary:
      "React 18 + TypeScript + Tailwind CSS frontend paired with a Python Flask REST API, JWT authentication, PostgreSQL (Supabase), pluggable StorageAdapter (Local, Supabase Storage, optional AWS S3 via boto3), and Render production deployment.",
    frontendImplementation:
      "React 18 + TypeScript + Vite + Tailwind CSS SPA with AuthContext, 12-hour AM/PM capsule scheduler, synchronized live countdown timers, drag-and-drop file upload preview, and unlocked capsule notification bell.",
    backendImplementation:
      "Python Flask 3.1 REST API with Werkzeug salted password hashing, JWT authentication, rate limiting, server_time synchronization, and strict server-side UTC time-lock enforcement.",
    databaseArchitecture:
      "PostgreSQL (Supabase) for users and capsule metadata/unlock timestamps, paired with a unified StorageAdapter supporting Local, Supabase Storage, and optional AWS S3 (boto3).",
    keyFeatures: [
      "Server-side UTC time-locking with live countdowns synced to backend server_time",
      "JWT authentication, 12-hour AM/PM capsule scheduler, and unlocked capsule notifications",
      "Private file attachments (images, PDF, TXT) via pluggable Supabase Storage / optional AWS S3 adapters",
    ],
    challenges: [
      "Preventing early content leaks by stripping locked message bodies and blocking attachment routes server-side",
      "Synchronizing client countdown timers with backend UTC server_time across timezones",
    ],
    implementedSolutions: [
      "Enforced UTC unlock checks in Flask route handlers before serializing capsule body or serving attachment streams",
      "Returned authoritative backend server_time alongside unlock_at so client timers stay accurate",
    ],
    verifiedResults: [
      "9/9 local Pytest integration tests passing for authentication and server-side time-lock enforcement",
      "Deployed live on Render (futurebox.onrender.com) backed by Supabase PostgreSQL",
    ],
    futureImprovements: [
      "Email notification triggers when a scheduled capsule unlocks (Proposed)",
      "End-to-end automated production storage verification suite (Proposed)",
    ],
    architectureDiagram: {
      subtitle:
        "Deployed on Render with Supabase PostgreSQL; AWS S3 is an optional storage adapter.",
      nodes: [
        {
          id: "fb-react",
          label: "React + TypeScript UI",
          layer: "Client",
          role: "Capsule Scheduler & Live Countdowns",
          details:
            "React 18 + Tailwind CSS frontend with AuthContext, 12-hour AM/PM scheduler, and live countdowns synced to backend server_time.",
          status: "implemented",
        },
        {
          id: "fb-flask",
          label: "Flask REST API & JWT",
          layer: "API & Auth",
          role: "Server-Side UTC Time-Locking",
          details:
            "Flask 3.1 backend with JWT auth, Werkzeug password hashing, and strict UTC lock enforcement that omits locked bodies and blocks early downloads.",
          status: "implemented",
        },
        {
          id: "fb-render",
          label: "Render Production Host",
          layer: "Data & Infra",
          role: "Implemented Production Deployment",
          details:
            "Actual production web hosting via render.yaml (futurebox.onrender.com).",
          status: "implemented",
        },
        {
          id: "fb-pg",
          label: "PostgreSQL (Supabase)",
          layer: "Data & Infra",
          role: "Users, Capsules & Storage Adapter",
          details:
            "Stores user accounts, capsule metadata, UTC unlock timestamps, and supports Supabase Storage via StorageAdapter.",
          status: "implemented",
        },
        {
          id: "fb-s3",
          label: "AWS S3 Adapter (boto3)",
          layer: "Data & Infra",
          role: "Optional Supported Storage Backend",
          details:
            "Implemented behind the pluggable StorageAdapter interface as an optional cloud storage backend (not the primary Render host).",
          status: "optional",
        },
      ],
    },
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "PostgreSQL",
      "Supabase",
      "AWS S3",
      "Render",
      "JWT Auth",
    ],
    screenshots: [
      {
        src: "/images/projects/futurebox-dashboard.png",
        alt: "FutureBox Dashboard",
        caption: "FutureBox Dashboard — Capsule Analytics & Live Countdowns",
      },
      {
        src: "/images/projects/futurebox-create.png",
        alt: "FutureBox Create Capsule",
        caption: "Create Capsule — 12-Hour UTC Scheduler & Attachment Upload",
      },
    ],
    repoUrl: "https://github.com/rahulbicky/FutureBox",
    demoUrl: "https://futurebox.onrender.com",
  },
  {
    id: "mental-health-score-predictor",
    title: "Mental Health Score Predictor",
    icon: "cpu",
    tagline: "ML Regression Web App & FastAPI Service",
    badge: null,
    category: "ml-analytics",
    isFlagship: false,
    isFeatured: false,
    description:
      "Machine learning web application predicting student mental health scores (0–10) from 12 behavioral and lifestyle inputs using a Scikit-learn regression pipeline.",
    problemStatement:
      "Connecting tabular ML regression models to clean, validated web APIs with separated frontend and backend cloud deployments.",
    proposedSolution:
      "Built Pydantic-validated FastAPI prediction endpoints serving a Scikit-learn pipeline alongside an HTML/CSS/JavaScript frontend deployed separately on Render.",
    keyFeatures: [
      "12-input Scikit-learn regression pipeline for 0–10 score prediction",
      "Strict Pydantic request validation on FastAPI endpoints",
      "Decoupled frontend and backend cloud deployment on Render",
    ],
    tags: [
      "Python",
      "Scikit-learn",
      "FastAPI",
      "Pydantic",
      "HTML/CSS/JS",
      "Render",
    ],
    screenshots: [],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: "ecommerce-bi-analytics",
    title: "AI-Powered E-Commerce Intelligence Platform",
    icon: "barChart",
    tagline: "Indexed MySQL Warehouse, ML Forecasting & LangGraph Text-to-SQL",
    badge: "Featured Project",
    category: "ml-analytics",
    isFlagship: false,
    isFeatured: false,
    description:
      "End-to-end analytics and AI intelligence platform with an indexed MySQL data warehouse analyzing 98K+ orders, 94K+ customers, and R$15.74M revenue, paired with ML segmentation/forecasting, a 7-page React/FastAPI dashboard, Power BI reports, and a LangGraph Text-to-SQL assistant.",
    problemStatement:
      "Raw e-commerce datasets require reliable ETL, fast analytical querying, demand forecasting, and safe natural-language querying without SQL injection or unverified numerical hallucinations.",
    proposedSolution:
      "Engineered automated Python ETL into an indexed MySQL warehouse, built RFM K-Means, PCA, SARIMAX, and FP-Growth recommendation models, and exposed a 7-page React/FastAPI UI with a LangGraph Text-to-SQL assistant featuring numerical verification and response caching.",
    architectureSummary:
      "7-page React + Recharts/Plotly frontend backed by FastAPI REST endpoints and a LangGraph + Groq Text-to-SQL assistant querying an indexed MySQL warehouse alongside Power BI DAX reports.",
    keyFeatures: [
      "ETL pipelines and indexed MySQL warehouse analyzing 98K+ orders, 94K+ customers, and R$15.74M revenue",
      "RFM K-Means customer segmentation, PCA, SARIMAX time-series forecasting, and FP-Growth category recommendations",
      "7-page React/FastAPI dashboard, Power BI reports, and LangGraph AI assistant with secure Text-to-SQL, numerical verification, and caching",
    ],
    verifiedResults: [
      "Achieved sub-7 ms benchmarked analytics API latency on indexed MySQL warehouse queries",
      "SARIMAX demand forecasting achieved 19.48% daily WAPE",
      "Category recommendation pipeline achieved 38.80% Hit Rate@5",
      "Verified with 38 automated tests passing",
    ],
    tags: [
      "Python",
      "MySQL",
      "FastAPI",
      "React",
      "Power BI",
      "Scikit-learn",
      "LangGraph",
      "Groq",
    ],
    screenshots: [],
    repoUrl: "https://github.com/rahulbicky",
    demoUrl: null,
  },
  {
    id: "rahul-ai-hub",
    title: "Rahul AI Hub: AI-Powered Engineering Platform",
    icon: "sparkles",
    tagline: "Next.js AI Engineering Platform, Recruiter Matcher & AI Playground",
    badge: "Featured Project",
    category: "ai-agents",
    isFlagship: false,
    isFeatured: false,
    description:
      "AI-powered personal engineering platform combining a professional portfolio, academic research website, Recruiter Hub, Groq-powered AI Resume Matcher, RAG assistant (Ask Rahul AI), interactive knowledge graph, and a 7-experiment AI Playground.",
    problemStatement:
      "Static portfolios rarely demonstrate live AI engineering, structured LLM evaluation, API security, and interactive experimentation in one cohesive production system.",
    proposedSolution:
      "Built a Next.js App Router + TypeScript platform integrating Groq SSE streaming, hybrid RAG retrieval, Zod-validated AI endpoints with rate limiting, browser-side Q-Learning, and dedicated Recruiter and Academic hubs.",
    architectureSummary:
      "Next.js 16 (App Router, Turbopack) + Tailwind CSS v4 frontend with lazy-loaded AI Playground, SVG Knowledge Graph, and Command Palette; server-side Groq API routes protected by Zod, Origin checks, and Upstash/in-memory rate limiting.",
    keyFeatures: [
      "Recruiter Hub, Groq-powered AI Resume Matcher, RAG assistant (Ask Rahul AI), and interactive Knowledge Graph",
      "7 interactive AI experiments covering Q-Learning Gridworld, RAG simulation, claim verification, and prompt engineering",
      "29 production routes on Vercel with API validation, rate limiting, and 11 passing regression tests",
    ],
    verifiedResults: [
      "Deployed on Vercel with 29 routes and 11 passing automated regression tests",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Groq",
      "RAG",
      "Vercel",
    ],
    screenshots: [],
    repoUrl: "https://github.com/rahulbicky/rahul-ai-hub",
    demoUrl: "https://rahul-ai-hub.vercel.app",
  },
];

export const featuredProjects = allProjects.filter((p) => p.isFeatured);
export const flagshipProjects = allProjects.filter((p) => p.isFlagship);
