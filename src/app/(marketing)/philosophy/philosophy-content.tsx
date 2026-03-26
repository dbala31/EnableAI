"use client";

import { motion } from "motion/react";
import { CTASection } from "@/components/sections/cta-section";

const beliefs = [
  {
    number: "01",
    title: "Your data never leaves your infrastructure",
    body: "MCP is a protocol, not a platform. We build servers that run inside your network, connecting Claude to your data sources through secure, read-only APIs. Your data stays where it is. We never see it, store it, or route it through our systems.",
  },
  {
    number: "02",
    title: "Specificity is the only credibility",
    body: "We don\u2019t say we \u2018leverage AI to transform your business.\u2019 We say we connect your PostgreSQL patent database to Claude so your IP team searches 400,000 records in natural language instead of SQL. If we can\u2019t name the data source, the integration method, and the measurable outcome, we don\u2019t make the claim.",
  },
  {
    number: "03",
    title: "Every integration ships with monitoring",
    body: "An MCP server without observability is a liability. Every integration we deploy includes structured logging, error alerting, and a usage dashboard. You see exactly what Claude is accessing, how often, and whether it\u2019s working.",
  },
  {
    number: "04",
    title: "Fixed scope eliminates trust problems",
    body: "Hourly billing creates misaligned incentives. We scope every engagement during a one-week discovery phase and deliver a fixed-price proposal before writing any integration code. You know what you\u2019re getting, what it costs, and when it ships.",
  },
  {
    number: "05",
    title: "We do the homework before the first call",
    body: "Before we meet you, we\u2019ve already studied your public API docs, your engineering blog, your job postings, and your open-source repos. We show up with a draft integration plan, not a discovery questionnaire.",
  },
  {
    number: "06",
    title: "Enterprise AI fails without domain expertise",
    body: "A generic AI integration is a demo. A useful one requires understanding how compliance teams actually review regulatory updates, how patent analysts structure prior art searches, and how research teams process SEC filings. We chose three verticals and went deep.",
  },
];

export function PhilosophyContent() {
  return (
    <>
      {/* Subtle grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              rgba(255, 255, 255, 0.03) 0px,
              rgba(255, 255, 255, 0.03) 1px,
              transparent 1px,
              transparent 80px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.03) 0px,
              rgba(255, 255, 255, 0.03) 1px,
              transparent 1px,
              transparent 80px
            )
          `,
          maskImage:
            "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
        }}
      />

      {/* Hero header */}
      <section className="relative z-10 pt-40 pb-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-semibold text-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Philosophy
          </motion.h1>
          <motion.p
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            What we believe about building enterprise AI integrations.
          </motion.p>
        </div>
      </section>

      {/* Beliefs */}
      <section className="relative z-10 px-6">
        <div className="mx-auto max-w-4xl">
          {beliefs.map((belief, i) => (
            <motion.article
              key={belief.number}
              className={`py-16 ${i < beliefs.length - 1 ? "border-b border-border/20" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <span className="font-mono text-sm text-text-secondary tracking-widest uppercase">
                {belief.number}
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold leading-tight max-w-2xl text-text">
                {belief.title}
              </h2>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-2xl">
                {belief.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="relative z-10">
        <CTASection
          headline="Ready to talk specifics?"
          description="Tell us about your data sources and what you want Claude to do. We'll come prepared."
          buttonLabel="Work With Us"
          buttonHref="/contact"
        />
      </div>
    </>
  );
}
