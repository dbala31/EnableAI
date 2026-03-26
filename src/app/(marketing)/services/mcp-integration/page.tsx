"use client";

import { motion } from "motion/react";
import { CTASection } from "@/components/sections/cta-section";

const steps = [
  {
    number: "01",
    title: "Data Source Audit",
    description:
      "We inventory every database, API, and document store. We map data flows and flag security considerations.",
  },
  {
    number: "02",
    title: "Architecture Design",
    description:
      "We design the MCP server topology: which sources get dedicated servers, how auth flows work, where caching helps.",
  },
  {
    number: "03",
    title: "Server Development",
    description:
      "Production-grade MCP servers in TypeScript or Python with error handling, rate limiting, and structured logging.",
  },
  {
    number: "04",
    title: "Testing",
    description:
      "End-to-end testing with Claude to validate query accuracy, response formatting, and edge case handling.",
  },
  {
    number: "05",
    title: "Deploy & Monitor",
    description:
      "Deploy to your infrastructure, configure dashboards, set up alerting, and hand off runbooks.",
  },
];

const dataSources = [
  "PostgreSQL",
  "MySQL",
  "Salesforce",
  "SharePoint",
  "Google Workspace",
  "Confluence",
  "Jira",
  "Slack",
  "REST APIs",
  "GraphQL APIs",
  "S3/GCS",
  "SFTP",
  "Custom DBs",
  "USPTO/EPO",
  "SEC EDGAR",
  "Regulatory DBs",
];

const engagementCards = [
  {
    title: "Fixed Scope",
    description:
      "Every engagement starts with a detailed scope document. You approve the plan before we write a line of code.",
  },
  {
    title: "Per-Integration Pricing",
    description:
      "Each data source is priced independently. Start with one, prove value, then expand.",
  },
  {
    title: "2\u20136 Week Timeline",
    description:
      "Most integrations ship in 2\u20136 weeks. Weekly progress updates and a staging environment from day one.",
  },
];

export default function MCPIntegrationPage() {
  return (
    <div className="relative min-h-screen">
      {/* Subtle grid background with radial fade */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 80px)",
          maskImage:
            "radial-gradient(ellipse 70% 50% at 50% 30%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 50% at 50% 30%, black, transparent)",
        }}
      />

      <div className="relative z-10">
        {/* Hero */}
        <header className="pt-40 pb-20 px-6 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-semibold tracking-tight text-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            MCP Integration Stacks
          </motion.h1>
          <motion.p
            className="mt-6 text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Custom MCP servers that connect Claude to your data. Secure,
            read-only, deployed in your infrastructure.
          </motion.p>
        </header>

        {/* Problem / Solution */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-text mb-4">
                The Integration Gap
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                Claude is powerful but it can&apos;t access your internal data.
                Your team wastes hours copying context into prompts, and the
                answers are only as good as what they remember to paste in.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-text mb-4">
                The MCP Solution
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                MCP servers give Claude structured, secure access to your
                databases and APIs. Your team asks Claude directly and gets
                answers grounded in real data, with citations back to the source.
              </p>
            </motion.div>
          </div>
        </section>

        {/* How We Build */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              How We Build
            </motion.h2>

            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8">
              {/* Connecting line on desktop */}
              <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-border/50" />

              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  className="relative text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="block text-7xl font-semibold text-white/5 select-none pointer-events-none leading-none mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-semibold text-text mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Connect */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              What We Connect
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {dataSources.map((source, i) => (
                <motion.div
                  key={source}
                  className="bg-surface/50 border border-border/50 rounded-lg p-4 text-sm text-text-secondary text-center hover:border-border transition-colors"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  viewport={{ once: true }}
                >
                  {source}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Engagement Model */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Engagement Model
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {engagementCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="bg-surface/50 border border-border/50 rounded-xl p-8 hover:border-border transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-text mb-3">
                    {card.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline="Ready to connect your data?"
          description="Tell us about your data sources. We'll design an integration plan within one week."
          buttonLabel="Work With Us"
          buttonHref="/contact"
        />
      </div>
    </div>
  );
}
