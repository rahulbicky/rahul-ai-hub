import type { ResearchItem } from "@/types/portfolio";

// Keep research entries factual and configurable. Add real publications or
// experiment links here as they become available.
export const researchItems: ResearchItem[] = [
  {
    id: "ongoing-nlp-agents",
    title: "Applied NLP & Multi-Turn Conversational Systems",
    category: "ongoing",
    status: "Ongoing Exploration",
    summary:
      "Investigating context retention, follow-up reasoning, and reliable response grounding in multi-turn AI assistants.",
    focusTags: ["NLP", "LLMs", "Context Grounding"],
    link: null,
  },
  {
    id: "ongoing-cloud-ml",
    title: "Scalable ML Inference & Cloud Workflows",
    category: "experiment",
    status: "Active Experimentation",
    summary:
      "Evaluating lightweight deployment patterns, latency-aware serving, and modular API design for real-world AI applications.",
    focusTags: ["Cloud", "MLOps", "Inference"],
    link: null,
  },
];
