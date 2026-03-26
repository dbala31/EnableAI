import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

interface BlogPost {
  title: string;
  date: string;
  author: string;
  readingTime: string;
  content: string;
}

const blogPosts: Record<string, BlogPost> = {
  "what-is-the-model-context-protocol": {
    title: "What Is the Model Context Protocol?",
    date: "March 15, 2026",
    author: "Enable Team",
    readingTime: "8 min read",
    content: `The Model Context Protocol (MCP) is an open standard developed by Anthropic that enables AI models like Claude to securely connect to external data sources in real time. Rather than relying solely on training data or manually pasted context, MCP lets Claude query databases, read documents, and interact with APIs — all through a standardized interface that organizations control.

At its core, MCP follows a client-server architecture. The AI application (such as Claude Desktop or a custom integration) acts as the MCP client, while your organization deploys MCP servers that expose specific data sources. Each server defines a set of tools and resources that Claude can invoke during a conversation. This means Claude can pull the latest contract from your document management system, query a regulatory database, or check current portfolio positions — without ever having direct access to your infrastructure.

Security is built into the protocol from the ground up. MCP servers run inside your network perimeter, and you define exactly which data sources are exposed and what operations are permitted. Read-only access is the default posture. Every request is authenticated, every response is logged, and organizations retain full control over what Claude can see. This makes MCP particularly attractive for regulated industries like legal, financial services, and healthcare where data governance is non-negotiable.

The practical impact for enterprise teams is significant. Research workflows that previously required analysts to manually search across multiple systems, copy-paste findings, and synthesize results can now be orchestrated by Claude in a single conversation. Our clients in the legal vertical have reported 60–70% reductions in regulatory research time after deploying MCP integrations connected to their case law databases and compliance monitoring feeds.`,
  },
  "building-your-first-mcp-server": {
    title: "Building Your First MCP Server",
    date: "February 22, 2026",
    author: "Enable Team",
    readingTime: "12 min read",
    content: `Building an MCP server is more accessible than you might expect. In this guide, we walk through creating a server that gives Claude read access to a PostgreSQL database — one of the most common starting points for enterprise MCP integrations. By the end, you will have a working server that lets Claude query your data through natural conversation.

An MCP server is a lightweight process that communicates over standard I/O or HTTP using the MCP protocol. It registers tools (functions Claude can call), resources (data Claude can read), and prompts (templates that guide Claude's behavior). For a database integration, the primary tool you expose is a query function that accepts a natural-language question, translates it into a safe SQL query, and returns structured results. The server validates every query against an allowlist of tables and operations, ensuring Claude can only read from approved schemas.

The development workflow follows a pattern we use on every client engagement. First, define your schema surface area — which tables and columns should Claude have access to. Second, implement the tool handlers with proper input validation and parameterized queries. Third, write integration tests that verify both happy-path queries and edge cases like SQL injection attempts. Fourth, deploy behind your existing authentication layer and configure logging. The entire process typically takes one to two days for a single data source.

One pattern that accelerates production readiness is the "shadow mode" approach. Before going live, route real user questions through the MCP server but display results alongside manual research outputs. This lets your team validate accuracy, tune query patterns, and build confidence before fully integrating Claude-powered research into daily workflows. We recommend running shadow mode for at least two weeks with active monitoring before cutting over to production.`,
  },
  "enterprise-ai-workflows-with-claude": {
    title: "Enterprise AI Workflows with Claude",
    date: "January 10, 2026",
    author: "Enable Team",
    readingTime: "10 min read",
    content: `Enterprise AI adoption is moving beyond simple chatbot interfaces into structured, multi-step workflows where Claude acts as a research analyst embedded in your team's existing processes. The key difference between a proof-of-concept and a production workflow is the infrastructure around the model: human-in-the-loop review gates, compliance guardrails, audit logging, and graceful error handling.

A well-designed enterprise workflow breaks complex tasks into discrete stages, each with defined inputs, outputs, and validation criteria. For example, a regulatory change monitoring workflow might consist of four stages: (1) Claude scans new regulatory filings via MCP-connected data sources, (2) it drafts impact summaries for each relevant change, (3) a compliance analyst reviews and approves or edits the summaries, and (4) approved summaries are routed to affected business units. Each stage produces artifacts that are logged, versioned, and auditable — a requirement in every regulated industry we serve.

Human-in-the-loop design is not just a compliance checkbox; it is an accuracy multiplier. Our financial research clients use a pattern where Claude generates draft analyses from SEC filings, and analysts review them before distribution. This workflow catches the 5–10% of cases where Claude misinterprets nuanced financial language, while still saving 80% of the manual research time. The review interface surfaces Claude's reasoning and source citations, making it straightforward for analysts to verify claims.

Compliance guardrails operate at multiple levels. Input guardrails validate that requests fall within approved use cases and do not attempt to access restricted data. Output guardrails scan Claude's responses for potential hallucinations, unsupported claims, or sensitive data leakage before results reach end users. We implement these as middleware in the MCP server layer, ensuring they apply consistently regardless of which client application triggers the workflow. Combined with comprehensive audit logging, this architecture meets the regulatory requirements of our most security-conscious clients.`,
  },
};

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];
  if (!post) {
    return { title: "Post Not Found — Enable" };
  }
  return {
    title: `${post.title} — Enable`,
    description: post.content.slice(0, 160),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  return (
    <article className="pt-32 pb-20 px-6">
      <div className="mx-auto max-w-prose">
        <Link
          href="/blog"
          className="text-sm text-text-muted hover:text-accent transition-colors mb-8 inline-block"
        >
          &larr; Back to Blog
        </Link>
        <header className="mb-12">
          <h1 className="text-h1 font-semibold tracking-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-text-muted">
            <span>{post.date}</span>
            <span>&middot;</span>
            <span>{post.author}</span>
            <span>&middot;</span>
            <span>{post.readingTime}</span>
          </div>
        </header>
        <div className="space-y-6 text-text-secondary leading-relaxed">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
