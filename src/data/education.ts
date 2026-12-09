import type { EducationItem } from "@/types/portfolio";

export const educationItems: EducationItem[] = [
  {
    id: "msc-ai-ml",
    degree: "Master of Science (M.Sc.)",
    field: "Artificial Intelligence and Machine Learning",
    institution: "Indian Institute of Information Technology, Lucknow",
    shortName: "IIIT Lucknow",
    location: "Lucknow, India",
    period: "2025 – 2027",
    grade: "CGPA: 7.2",
    status: "Currently Pursuing",
    logoPath: "/images/iiit-lucknow-logo.png",
    highlights: [
      "Teaching Assistant (2025 – Present): Conducting tutorials in Machine Learning, Deep Learning, and Probability & Statistics",
      "Specializing in Multi-Agent AI Systems, Retrieval-Augmented Generation (RAG), NLP, and Cloud AI deployment",
    ],
  },
  {
    id: "bsc-mathematics",
    degree: "Bachelor of Science (B.Sc.)",
    field: "Mathematics",
    institution: "Sido Kanhu Murmu University, Dumka",
    location: "Dumka, India",
    period: null,
    grade: "CGPA: 7.24",
    status: "Completed",
    logoPath: null,
    highlights: [
      "Qualified IIT JAM 2025 (Mathematics) — Ranked among the Top 10% of candidates nationwide (AIR 1123 out of 12,079 appeared candidates)",
      "Mathematical foundation in linear algebra, probability, calculus, and optimization for ML/DL",
    ],
  },
];
