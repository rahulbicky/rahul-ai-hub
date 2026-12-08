import type { SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  firstName: "Rahul",
  lastName: "Kumar",
  name: "Rahul Kumar",
  shortBrand: "RK",
  title: "AI/ML Engineer & Research Enthusiast",
  description:
    "Passionate about building AI-powered solutions, exploring advanced machine learning, NLP and deploying real-world applications on the cloud.",
  profileImage: "/images/profile-portrait.png",
  // Set your resume PDF path (e.g., "/resume/Rahul-Kumar-Resume.pdf") or external URL when ready.
  resumeUrl: null,
  // Verified contact and social links.
  socials: {
    email: "rahulkr18499@gmail.com",
    githubUrl: "https://github.com/rahulbicky",
    linkedinUrl: "https://www.linkedin.com/in/rahul-kumar-a50438381/",
  },
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Research", href: "#research" },
    { label: "Education", href: "#education" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],
  floatingHighlights: [
    { label: "AI/ML", subtitle: "Deep Learning", icon: "brain" },
    { label: "NLP", subtitle: "LLMs & Text", icon: "message" },
    { label: "Cloud", subtitle: "Scalable Infra", icon: "cloud" },
    { label: "Research", subtitle: "Applied AI", icon: "flask" },
  ],
};
