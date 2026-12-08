import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI & Machine Learning",
    description:
      "Modeling, deep learning, statistical evaluation, and NLP foundations.",
    icon: "brain",
    accent: "orange",
    skills: [
      { name: "Python", icon: "code" },
      { name: "Machine Learning", icon: "cpu" },
      { name: "Deep Learning", icon: "brain" },
      { name: "PyTorch", icon: "sparkles" },
      { name: "Natural Language Processing", icon: "message" },
      { name: "Scikit-learn & XGBoost", icon: "barChart" },
    ],
  },
  {
    id: "genai-agentic",
    category: "Generative & Agentic AI",
    description:
      "Multi-agent orchestration, RAG pipelines, and grounded LLM systems.",
    icon: "bot",
    accent: "purple",
    skills: [
      { name: "Large Language Models", icon: "bot" },
      { name: "Retrieval-Augmented Generation", icon: "layers" },
      { name: "Multi-Agent AI Systems", icon: "workflow" },
      { name: "LangGraph & LangChain", icon: "gitBranch" },
      { name: "Prompt Engineering", icon: "terminal" },
      { name: "AI Application Development", icon: "sparkles" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    description:
      "Interactive, accessible, and responsive web interfaces.",
    icon: "layers",
    accent: "cyan",
    skills: [
      { name: "React", icon: "layers" },
      { name: "Next.js", icon: "globe" },
      { name: "TypeScript", icon: "terminal" },
      { name: "JavaScript", icon: "code" },
      { name: "HTML & CSS", icon: "box" },
      { name: "Responsive UI Development", icon: "sparkles" },
    ],
  },
  {
    id: "backend",
    category: "Backend Development",
    description:
      "Typed APIs, authentication, and scalable server-side architecture.",
    icon: "server",
    accent: "green",
    skills: [
      { name: "FastAPI", icon: "server" },
      { name: "Flask", icon: "server" },
      { name: "REST APIs", icon: "workflow" },
      { name: "Server-side Application Logic", icon: "terminal" },
      { name: "Authentication & RBAC", icon: "shield" },
      { name: "Backend Architecture", icon: "cpu" },
    ],
  },
  {
    id: "database",
    category: "Database & Storage",
    description:
      "Relational modeling, vector indexing, and semantic retrieval.",
    icon: "database",
    accent: "pink",
    skills: [
      { name: "PostgreSQL & pgvector", icon: "database" },
      { name: "Supabase", icon: "database" },
      { name: "MySQL", icon: "database" },
      { name: "SQL", icon: "terminal" },
      { name: "SQLAlchemy", icon: "layers" },
      { name: "FAISS Vector Search", icon: "brain" },
    ],
  },
  {
    id: "cloud",
    category: "Cloud & Deployment",
    description:
      "Containerization, cloud services, CI/CD, and production shipping.",
    icon: "cloud",
    accent: "orange",
    skills: [
      { name: "AWS (EC2, S3)", icon: "cloud" },
      { name: "Docker", icon: "box" },
      { name: "Vercel", icon: "globe" },
      { name: "Render", icon: "server" },
      { name: "Git & GitHub Actions", icon: "gitBranch" },
      { name: "Application Deployment", icon: "workflow" },
    ],
  },
];
