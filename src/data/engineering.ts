import type { EngineeringHighlightItem } from "@/types/portfolio";

export const engineeringHighlights: EngineeringHighlightItem[] = [
  {
    id: "system-design",
    title: "System Design & Architecture",
    description:
      "Multi-tenant isolation, LangGraph state machines, and layered REST architectures.",
    demonstratedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
    ],
    icon: "layers",
    accent: "orange",
  },
  {
    id: "frontend-dev",
    title: "Frontend Development",
    description:
      "Responsive React, Next.js, and TypeScript interfaces with real-time streaming.",
    demonstratedIn: [
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "globe",
    accent: "cyan",
  },
  {
    id: "backend-apis",
    title: "Backend & REST API Development",
    description:
      "Typed FastAPI & Flask services with Pydantic validation, SSE, and background jobs.",
    demonstratedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "server",
    accent: "green",
  },
  {
    id: "fullstack-integration",
    title: "Frontend & Backend Integration",
    description:
      "End-to-end SSE token streaming, synchronized server_time timers, and auth flows.",
    demonstratedIn: [
      { id: "futurebox", title: "FutureBox" },
      { id: "mental-health-score-predictor", title: "Mental Health Predictor" },
    ],
    icon: "workflow",
    accent: "purple",
  },
  {
    id: "database-design",
    title: "Database & Vector Design",
    description:
      "Normalized PostgreSQL/MySQL schemas, SQLAlchemy ORMs, pgvector HNSW, and FAISS.",
    demonstratedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "ecommerce-bi-analytics", title: "E-Commerce BI" },
    ],
    icon: "database",
    accent: "pink",
  },
  {
    id: "auth-security",
    title: "Authentication, RBAC & App Security",
    description:
      "JWT RBAC, tenant API keys, Fernet encryption, rate limiting, and UTC lock checks.",
    demonstratedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "shield",
    accent: "orange",
  },
  {
    id: "rag-multi-agent",
    title: "RAG & Multi-Agent AI Workflows",
    description:
      "LangGraph supervisor routing, per-thread FAISS RAG, FastEmbed, and claim verification.",
    demonstratedIn: [
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
      { id: "manasbot", title: "ManasBot" },
    ],
    icon: "bot",
    accent: "purple",
  },
  {
    id: "cloud-git",
    title: "Cloud Deployment & Version Control",
    description:
      "Production deployments on Vercel & Render, Docker, AWS S3/EC2, and Git/GitHub CI.",
    demonstratedIn: [
      { id: "futurebox", title: "FutureBox" },
      { id: "mental-health-score-predictor", title: "Mental Health Predictor" },
    ],
    icon: "cloud",
    accent: "cyan",
  },
];
