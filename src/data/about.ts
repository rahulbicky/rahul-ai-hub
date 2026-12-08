import type { AboutConfig } from "@/types/portfolio";

export const aboutConfig: AboutConfig = {
  eyebrow: "About Me",
  heading: "AI/ML Engineer & Research Enthusiast",
  paragraphs: [
    "I am currently pursuing an M.Sc. in Artificial Intelligence and Machine Learning at IIIT Lucknow, with an academic background in Mathematics.",
    "My interests include Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Generative AI and Cloud Computing.",
    "I enjoy building intelligent applications, exploring emerging technologies and solving real-world problems through AI and software development.",
  ],
  focusAreas: [
    {
      title: "AI & Machine Learning",
      description:
        "Designing machine learning systems and applying mathematical foundations to real-world problems.",
      icon: "brain",
    },
    {
      title: "Deep Learning",
      description:
        "Exploring neural network architectures and modern representation learning techniques.",
      icon: "cpu",
    },
    {
      title: "NLP & Generative AI",
      description:
        "Building natural language processing workflows, conversational agents, and generative AI applications.",
      icon: "message",
    },
    {
      title: "Cloud Computing",
      description:
        "Deploying scalable, reliable AI-powered applications and services on the cloud.",
      icon: "cloud",
    },
  ],
  personalDetails: [
    { label: "Full Name", value: "Rahul Kumar" },
    { label: "Institution", value: "IIIT Lucknow" },
    { label: "Program", value: "M.Sc. in AI & Machine Learning" },
    { label: "Email", value: "rahulkr18499@gmail.com" },
  ],
};
