import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "About — Enable",
  description:
    "Enable builds custom MCP integrations connecting enterprise data sources to Claude.",
};

const principles = [
  {
    title: "Specificity over impressiveness",
    description:
      "We show our work, name our tools, and quantify our results. No vague promises, no hand-waving. Every proposal includes concrete data sources, integration endpoints, and measurable outcomes.",
  },
  {
    title: "Fixed scope, no surprises",
    description:
      "Every engagement has a clear deliverable, timeline, and price. We scope thoroughly during discovery so neither side encounters unexpected costs or shifting goalposts.",
  },
  {
    title: "Your infrastructure, your data",
    description:
      "MCP servers deploy in your environment. We never see your data. Every integration is designed for your security and compliance requirements from day one.",
  },
  {
    title: "Monitoring is not optional",
    description:
      "Every integration ships with dashboards, alerting, and logging. We don't hand off code and disappear. If something breaks at 2 AM, you'll know about it before your users do.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        description="Building the infrastructure layer between enterprise data and Claude."
      />

      {/* Founding Story */}
      <section className="pb-16 px-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-body-lg text-text-secondary leading-relaxed">
            Enable was founded to solve a specific problem: enterprises have
            valuable data locked in databases, document stores, and SaaS
            platforms that Claude can&apos;t access. We build the MCP
            integration layer that connects these data sources to Claude,
            enabling teams to work with their own data through natural
            conversation.
          </p>
          <p className="mt-4 text-body-lg text-text-secondary leading-relaxed">
            We specialize in regulated industries — legal, patent, and financial
            research — where data security, compliance, and auditability are
            non-negotiable. Every integration we build deploys in your
            infrastructure, follows your security policies, and ships with
            monitoring out of the box.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-h2 font-semibold mb-10">Team</h2>
          <div className="flex flex-col sm:flex-row items-start gap-8">
            {/* Placeholder Avatar */}
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-background border border-border text-2xl font-semibold text-text-secondary">
              EN
            </div>
            <div>
              <h3 className="text-h3 font-medium text-text">Founder</h3>
              <p className="text-sm text-text-secondary">
                Founder & Principal Engineer
              </p>
              <p className="mt-4 text-text-secondary leading-relaxed">
                Before Enable, the founder spent a decade building data
                infrastructure at scale — ETL pipelines, API layers, and
                real-time data platforms for enterprises in regulated industries.
                When Anthropic released the Model Context Protocol, the path
                forward was clear: the same data engineering discipline applied
                to a new problem.
              </p>
              <p className="mt-3 text-text-secondary leading-relaxed">
                Every engagement at Enable reflects this background:
                methodical data architecture, comprehensive testing, and
                production-grade monitoring. We treat MCP integrations as
                infrastructure, not experiments.
              </p>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                LinkedIn &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-h2 font-semibold mb-12">
            Operating Principles
          </h2>
          <div className="space-y-10">
            {principles.map((p) => (
              <div key={p.title}>
                <h3 className="text-h3 font-medium text-text">{p.title}</h3>
                <p className="mt-2 text-text-secondary leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Let's build your integration"
        description="We'll map your data sources, design the MCP integration architecture, and give you a fixed-scope proposal within one week."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
      />
    </>
  );
}
