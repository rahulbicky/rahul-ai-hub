import type { SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  firstName: "Rahul",
  lastName: "Kumar",
  name: "Rahul Kumar",
  shortBrand: "RK",
  title: "AI/ML Engineer | Full Stack Developer | AI Research Enthusiast",
  description:
    "Building intelligent AI systems, modern web applications, scalable backend solutions, and cloud-powered applications to solve real-world problems.",
  profileImage: "/images/profile-portrait.png",
  resumeUrl: "/resume/Rahul_Kumar_Resume.pdf",
  socials: {
    email: "rahulkr18499@gmail.com",
    githubUrl: "https://github.com/rahulbicky",
    linkedinUrl: "https://www.linkedin.com/in/rahul-kumar-a50438381/",
    leetcodeUrl: "https://leetcode.com/u/rahulbicky_123/",
  },
  college: {
    name: "Indian Institute of Information Technology, Lucknow",
    shortName: "IIIT Lucknow",
    degree: "M.Sc. in Artificial Intelligence & Machine Learning",
    period: "2025 – 2027",
    logoPath: "/images/iiit-lucknow-logo.png",
  },
  heroTechBadges: [
    "Python",
    "PyTorch",
    "React",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "AWS",
    "LLMs",
  ],
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Coding", href: "#coding-activity" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
};
