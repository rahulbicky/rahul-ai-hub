import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GlobalCommandPalette } from "@/components/layout/GlobalCommandPalette";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { siteConfig } from "@/data/site";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Rahul Kumar — Rahul AI Hub | AI/ML & Full-Stack Engineer",
    template: "%s | Rahul Kumar",
  },
  description:
    "Rahul AI Hub — AI-powered personal engineering platform by Rahul Kumar (M.Sc. AI & ML, IIIT Lucknow), featuring Agentic AI, RAG, full-stack systems, Recruiter Hub, AI Playground, and academic research.",
  keywords: [
    "Rahul Kumar",
    "AI/ML Engineer",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Generative AI",
    "IIIT Lucknow",
    "FutureBox",
    "Multi AI Research Assistant",
    "ManasBot",
  ],
  authors: [{ name: "Rahul Kumar" }],
  creator: "Rahul Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Rahul AI Hub — Rahul Kumar",
    title: "Rahul Kumar — Rahul AI Hub | AI/ML & Full-Stack Engineer",
    description:
      "AI-powered engineering platform showcasing Agentic AI, RAG, full-stack development, reinforcement learning, Recruiter Hub, and academic research.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Kumar — Rahul AI Hub | AI/ML & Full-Stack Engineer",
    description:
      "M.Sc. AI & ML at IIIT Lucknow — Agentic AI, RAG, Full-Stack Development, AI Playground, and Recruiter Hub.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: SITE_URL,
    jobTitle: siteConfig.title,
    email: `mailto:${siteConfig.socials.email}`,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.college.name,
    },
    sameAs: [
      siteConfig.socials.githubUrl,
      siteConfig.socials.linkedinUrl,
      siteConfig.socials.leetcodeUrl,
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.name} — AI/ML Portfolio`,
    url: SITE_URL,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]),
          }}
        />
        <MotionProvider>
          {children}
          <GlobalCommandPalette />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
