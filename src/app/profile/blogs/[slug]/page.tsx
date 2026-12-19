import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

function isSafeMarkdownHref(href?: string): boolean {
  if (!href) return false;
  return (
    href.startsWith("#") ||
    (href.startsWith("/") && !href.startsWith("//")) ||
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:")
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = academicProfileConfig.blogPosts.find(
    (p) => p.published && p.slug === slug
  );
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: { absolute: `${post.title} | Rahul Kumar` },
    description: post.summary,
    alternates: { canonical: `/profile/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/profile/blogs/${post.slug}`,
      title: post.title,
      description: post.summary,
    },
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = academicProfileConfig.blogPosts.find(
    (p) => p.published && p.slug === slug
  );

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
      <Link
        href="/profile/blogs"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7900] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Blogs</span>
      </Link>

      <header className="space-y-3 border-b border-[var(--acad-border)] pb-6">
        <span className="rounded-full bg-[var(--acad-pill-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--acad-pill-text)]">
          {post.category}
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--acad-text)]">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--acad-muted)]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Published: {post.publishedAt}
          </span>
          <span>Updated: {post.updatedAt}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime}
          </span>
        </div>
      </header>

      <div className="prose max-w-none text-[var(--acad-text-body)]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }) => {
              if (!isSafeMarkdownHref(href)) {
                return <span>{children}</span>;
              }
              const isExternal =
                href?.startsWith("http://") || href?.startsWith("https://");
              return (
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="text-[#FF7900] underline underline-offset-2"
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}

export default function AcademicBlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <div className="h-48 animate-pulse rounded-2xl bg-[var(--acad-bg-alt)]" />
        </div>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
