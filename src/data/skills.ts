import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI & Machine Learning",
    description:
      "Predictive modeling, tabular regression, statistical evaluation, and data processing.",
    usageSummary:
      "Built Scikit-learn regression pipelines and Pandas/NumPy data workflows.",
    usedIn: [
      { id: "mental-health-score-predictor", title: "Mental Health Predictor" },
      { id: "ecommerce-bi-analytics", title: "E-Commerce BI" },
    ],
    icon: "cpu",
    accent: "orange",
    skills: [
      { name: "Python", icon: "code" },
      { name: "Machine Learning", icon: "cpu" },
      { name: "Scikit-learn", icon: "workflow" },
      { name: "XGBoost", icon: "barChart" },
      { name: "Pandas & NumPy", icon: "barChart" },
    ],
  },
  {
    id: "dl-nlp",
    category: "Deep Learning & NLP",
    description:
      "Neural architectures, dense embeddings, and multilingual semantic retrieval.",
    usageSummary:
      "Applied HuggingFace all-MiniLM-L6-v2 and FastEmbed ONNX for semantic search.",
    usedIn: [
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
      { id: "manasbot", title: "ManasBot" },
    ],
    icon: "brain",
    accent: "purple",
    skills: [
      { name: "Deep Learning", icon: "brain" },
      { name: "PyTorch", icon: "sparkles" },
      { name: "Natural Language Processing", icon: "message" },
      { name: "HuggingFace Embeddings", icon: "sparkles" },
      { name: "FastEmbed ONNX", icon: "cpu" },
    ],
  },
  {
    id: "generative-ai",
    category: "Generative AI",
    description:
      "Multi-agent orchestration, RAG pipelines, claim verification, and tool calling.",
    usageSummary:
      "Architected LangGraph StateGraph supervisors, FAISS RAG, and Groq LLM streaming.",
    usedIn: [
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
      { id: "manasbot", title: "ManasBot" },
    ],
    icon: "bot",
    accent: "orange",
    skills: [
      { name: "Large Language Models", icon: "bot" },
      { name: "LangGraph & LangChain", icon: "workflow" },
      { name: "Multi-Agent Orchestration", icon: "layers" },
      { name: "RAG Pipelines", icon: "layers" },
      { name: "Prompt Engineering & MCP", icon: "terminal" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    description:
      "Responsive SPAs, streaming chat interfaces, and accessible web applications.",
    usageSummary:
      "Built SSE streaming UIs, dashboards, and interactive case studies in React & Next.js.",
    usedIn: [
      { id: "multi-ai-research-assistant", title: "Research Assistant" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "globe",
    accent: "cyan",
    skills: [
      { name: "React", icon: "layers" },
      { name: "Next.js", icon: "globe" },
      { name: "TypeScript", icon: "terminal" },
      { name: "JavaScript", icon: "code" },
      { name: "Tailwind CSS & HTML/CSS", icon: "box" },
    ],
  },
  {
    id: "backend",
    category: "Backend Development",
    description:
      "Typed REST APIs, SSE streaming, JWT RBAC security, and server-side validation.",
    usageSummary:
      "Engineered multi-tenant FastAPI services and UTC time-locked Flask backends.",
    usedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "server",
    accent: "green",
    skills: [
      { name: "FastAPI", icon: "server" },
      { name: "Flask", icon: "server" },
      { name: "REST APIs & SSE", icon: "workflow" },
      { name: "SQLAlchemy & Pydantic", icon: "shield" },
      { name: "JWT Auth & RBAC", icon: "shield" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    description:
      "Relational data modeling, tenant-isolated vector indexes, and SQL analytics.",
    usageSummary:
      "Configured PostgreSQL + pgvector HNSW, per-thread FAISS, SQLite WAL, and MySQL.",
    usedIn: [
      { id: "manasbot", title: "ManasBot" },
      { id: "ecommerce-bi-analytics", title: "E-Commerce BI" },
    ],
    icon: "database",
    accent: "pink",
    skills: [
      { name: "PostgreSQL & pgvector", icon: "database" },
      { name: "MySQL", icon: "database" },
      { name: "FAISS Vector Search", icon: "brain" },
      { name: "SQLite (WAL)", icon: "database" },
      { name: "SQL (CTEs & Window Fn)", icon: "terminal" },
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    description:
      "Containerization, cloud storage adapters, CI workflows, and production hosting.",
    usageSummary:
      "Deployed full-stack apps on Vercel and Render with Supabase Storage & AWS S3/EC2.",
    usedIn: [
      { id: "futurebox", title: "FutureBox" },
      { id: "mental-health-score-predictor", title: "Mental Health Predictor" },
    ],
    icon: "cloud",
    accent: "cyan",
    skills: [
      { name: "AWS (EC2, S3)", icon: "cloud" },
      { name: "Docker", icon: "box" },
      { name: "Vercel & Render", icon: "globe" },
      { name: "Supabase", icon: "database" },
      { name: "GitHub Actions", icon: "gitBranch" },
    ],
  },
  {
    id: "dev-tools",
    category: "Developer Tools",
    description:
      "Version control, BI visualization, rapid prototyping, and automated testing.",
    usageSummary:
      "Used Git/GitHub, Power BI, Streamlit, and Pytest across engineering workflows.",
    usedIn: [
      { id: "ecommerce-bi-analytics", title: "E-Commerce BI" },
      { id: "futurebox", title: "FutureBox" },
    ],
    icon: "terminal",
    accent: "green",
    skills: [
      { name: "Git & GitHub", icon: "gitBranch" },
      { name: "Power BI & DAX", icon: "barChart" },
      { name: "Matplotlib & Seaborn", icon: "barChart" },
      { name: "Streamlit", icon: "layers" },
      { name: "Pytest", icon: "shield" },
    ],
  },
];
