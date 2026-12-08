import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI & Machine Learning",
    description: "Core modeling, neural architectures, and experimentation.",
    icon: "brain",
    skills: [
      { name: "Machine Learning", icon: "cpu" },
      { name: "Deep Learning", icon: "brain" },
      { name: "PyTorch", icon: "sparkles" },
      { name: "Scikit-Learn", icon: "workflow" },
    ],
  },
  {
    id: "nlp-llms",
    category: "NLP & Generative AI",
    description: "Language understanding, retrieval, and conversational agents.",
    icon: "message",
    skills: [
      { name: "Natural Language Processing", icon: "message" },
      { name: "Large Language Models", icon: "bot" },
      { name: "RAG Pipelines", icon: "layers" },
      { name: "Prompt Engineering", icon: "terminal" },
    ],
  },
  {
    id: "engineering",
    category: "Software & Backend",
    description: "Production APIs, web interfaces, and typed systems.",
    icon: "code",
    skills: [
      { name: "Python", icon: "code" },
      { name: "TypeScript", icon: "terminal" },
      { name: "Next.js & React", icon: "layers" },
      { name: "FastAPI / REST APIs", icon: "workflow" },
    ],
  },
  {
    id: "cloud-ops",
    category: "Cloud & Data",
    description: "Deploying, scaling, and managing real-world applications.",
    icon: "cloud",
    skills: [
      { name: "Cloud Deployment", icon: "cloud" },
      { name: "Docker & Containers", icon: "box" },
      { name: "Vector & SQL Databases", icon: "database" },
      { name: "Git & CI/CD", icon: "gitBranch" },
    ],
  },
];
