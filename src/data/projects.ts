import type { ProjectItem } from "@/types/portfolio";

export const featuredProjects: ProjectItem[] = [
  {
    id: "futurebox",
    title: "FutureBox",
    tagline: "Cloud-Based Digital Time Capsule",
    description:
      "Cloud-based digital time capsule designed for securely storing and scheduling personal memories and digital artifacts for future delivery.",
    problemStatement:
      "Important personal notes, media, and digital milestones are often scattered across devices or lost over time without intentional scheduling or secure long-term preservation.",
    proposedSolution:
      "A cloud-backed digital time capsule platform that organizes, secures, and schedules digital artifacts for future unlocking and delivery.",
    keyFeatures: [
      "Time-locked capsule creation with scheduled future unlock dates",
      "Cloud-based artifact storage and structured memory organization",
      "Clean, responsive interface for composing and managing capsules",
    ],
    icon: "cloud",
    tags: ["Cloud Architecture", "Full-Stack", "Security", "Storage"],
    screenshot: null,
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: "multi-ai-research-assistant",
    title: "Multi AI Research Assistant",
    tagline: "Interactive Research & Follow-Up Chat",
    description:
      "AI-powered research assistant with follow-up chat window functionality for synthesizing topics, querying context, and iterating on insights.",
    problemStatement:
      "Exploring technical literature and multi-faceted topics often requires switching between disconnected tools, losing conversational context during deep follow-up inquiry.",
    proposedSolution:
      "An AI-powered research workspace combining structured topic synthesis with an integrated follow-up chat window for continuous contextual exploration.",
    keyFeatures: [
      "Dedicated follow-up chat window preserving research context",
      "Multi-perspective AI synthesis for complex technical topics",
      "Structured, readable output designed for iterative research workflows",
    ],
    icon: "brain",
    tags: ["Multi-Agent AI", "NLP", "Conversational UI", "LLMs"],
    screenshot: null,
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: "manasbot",
    title: "ManasBot",
    tagline: "Intelligent Business & Support Chatbot",
    description:
      "Intelligent chatbot platform for business and customer support, enabling automated, context-aware conversations and streamlined service workflows.",
    problemStatement:
      "Businesses face high support volumes and repetitive customer inquiries that strain response times when handled purely manually.",
    proposedSolution:
      "An intelligent conversational AI platform tailored for business and customer support, delivering fast, context-aware responses and guided assistance.",
    keyFeatures: [
      "Automated customer support with context-aware dialogue handling",
      "Scalable conversational workflow architecture for business use cases",
      "Clean chat interface focused on clarity and responsiveness",
    ],
    icon: "bot",
    tags: ["Conversational AI", "Customer Support", "NLP", "Automation"],
    screenshot: null,
    repoUrl: null,
    demoUrl: null,
  },
];
