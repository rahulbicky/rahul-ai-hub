import type { ResearchItem } from "@/types/portfolio";

export const researchItems: ResearchItem[] = [
  {
    id: "agentic-rag-verification",
    title: "Agentic AI & Hybrid Claim Verification",
    category: "ongoing",
    status: "Ongoing Exploration",
    summary:
      "Exploring LangGraph multi-agent orchestration, per-thread FAISS retrieval, and neuro-symbolic claim verification to reduce hallucinations in research assistants.",
    focusTags: ["Agentic AI", "LangGraph", "RAG", "Verification"],
    link: "https://github.com/rahulbicky/multi-agent-AI-research-assistant",
  },
  {
    id: "multilingual-nlp-rag",
    title: "Multilingual NLP & Tenant-Isolated Retrieval",
    category: "ongoing",
    status: "Applied Exploration",
    summary:
      "Investigating multilingual semantic search (English, Hindi, Hinglish) using local FastEmbed ONNX models and pgvector HNSW indexing.",
    focusTags: ["NLP", "LLMs", "pgvector", "FastEmbed"],
    link: null,
  },
  {
    id: "cloud-ml-inference",
    title: "Scalable ML Inference & Cloud Systems",
    category: "experiment",
    status: "Active Engineering",
    summary:
      "Designing low-latency FastAPI streaming backends, rate-limited endpoints, and cloud-deployed ML/AI services.",
    focusTags: ["FastAPI", "AWS", "Cloud", "Streaming"],
    link: null,
  },
];
