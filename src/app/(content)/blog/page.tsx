import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Blog — Enable",
  description:
    "Technical deep-dives on MCP integrations, Claude workflows, and enterprise AI architecture.",
};

const posts = [
  {
    slug: "what-is-the-model-context-protocol",
    title: "What Is the Model Context Protocol?",
    excerpt:
      "A practical introduction to MCP — the open standard that lets AI models like Claude securely connect to your enterprise data sources in real time.",
    date: "Mar 2026",
    readingTime: "8 min read",
  },
  {
    slug: "building-your-first-mcp-server",
    title: "Building Your First MCP Server",
    excerpt:
      "Step-by-step guide to building, testing, and deploying an MCP server that gives Claude read access to a PostgreSQL database.",
    date: "Feb 2026",
    readingTime: "12 min read",
  },
  {
    slug: "enterprise-ai-workflows-with-claude",
    title: "Enterprise AI Workflows with Claude",
    excerpt:
      "How to design multi-step Claude workflows with human-in-the-loop review, compliance guardrails, and audit logging for regulated industries.",
    date: "Jan 2026",
    readingTime: "10 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Blog"
        description="Technical deep-dives on MCP integrations, Claude workflows, and enterprise AI architecture."
      />
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-3xl space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-surface border border-border rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm text-text-muted">{post.date}</span>
                <span className="text-sm text-text-muted">&middot;</span>
                <span className="text-sm text-text-muted">
                  {post.readingTime}
                </span>
              </div>
              <h2 className="text-h3 font-medium mb-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-text-secondary mb-4">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-accent hover:underline inline-flex items-center gap-1 text-sm"
              >
                Read &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
