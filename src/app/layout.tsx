import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rahul Kumar — AI/ML Engineer & Research Enthusiast",
    template: "%s | Rahul Kumar",
  },
  description:
    "Portfolio of Rahul Kumar, AI/ML Engineer & Research Enthusiast pursuing M.Sc. in Artificial Intelligence and Machine Learning at IIIT Lucknow.",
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
    siteName: "Rahul Kumar — AI/ML Portfolio",
    title: "Rahul Kumar — AI/ML Engineer & Research Enthusiast",
    description:
      "Passionate about building AI-powered solutions, exploring advanced machine learning, NLP and deploying real-world applications on the cloud.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Kumar — AI/ML Engineer & Research Enthusiast",
    description:
      "AI/ML Engineer & Research Enthusiast pursuing M.Sc. in AI & ML at IIIT Lucknow.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
