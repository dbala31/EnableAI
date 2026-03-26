"use client";

import { motion } from "motion/react";
import { CTASection } from "@/components/sections/cta-section";

const steps = [
  {
    number: "01",
    title: "Source Inventory",
    description:
      "We catalog every data source: databases, SaaS platforms, file stores, internal tools. We document schemas, access patterns, and ownership.",
  },
  {
    number: "02",
    title: "Schema Analysis",
    description:
      "We analyze existing schemas for AI readability. We identify normalization gaps, missing relationships, and naming inconsistencies.",
  },
  {
    number: "03",
    title: "API Design",
    description:
      "We design the API layer between your data and MCP servers. Endpoint design, query patterns optimized for Claude\u2019s context window, auth flows.",
  },
  {
    number: "04",
    title: "Pipeline Build",
    description:
      "Data quality and normalization pipelines that clean, transform, and validate your data before it reaches Claude.",
  },
];

const deliverables = [
  {
    title: "Data Source Inventory",
    description:
      "A comprehensive catalog of every data source, including schema documentation, freshness metrics, access patterns, and ownership mapping.",
  },
  {
    title: "AI-Optimized Schemas",
    description:
      "Redesigned schemas with consistent naming, proper relationships, and documentation Claude can reason about. Includes migration scripts.",
  },
  {
    title: "API Design Patterns",
    description:
      "A purpose-built API layer with endpoints optimized for Claude\u2019s context window. Pagination strategies, query patterns, response formatting.",
  },
  {
    title: "Data Quality Pipelines",
    description:
      "Automated pipelines that validate, normalize, and transform your data. Monitoring, alerting, and freshness guarantees.",
  },
];

const phases = [
  { week: "Week 1", label: "Discovery & inventory" },
  { week: "Weeks 2\u20133", label: "Schema & API design" },
  { week: "Weeks 4\u20138", label: "Pipeline build & validation" },
];

export default function DataArchitecturePage() {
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
            Data Architecture
          </motion.h1>
          <motion.p
            className="mt-6 text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We audit your data sources, design schemas for AI consumption, and
            build the API layer that powers MCP integrations.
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
                The Data Problem
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                Most organizations have data scattered across dozens of systems
                with inconsistent schemas, stale records, and no clear API
                layer. Plugging Claude into this mess produces unreliable
                answers.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-text mb-4">
                Architecture First
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                We design a clean data layer purpose-built for AI consumption.
                Normalized schemas, consistent naming, well-documented APIs, and
                data quality pipelines that ensure Claude works with accurate
                information.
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

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Connecting line on desktop */}
              <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-border/50" />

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

        {/* What You Get */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              What You Get
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {deliverables.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="bg-surface/50 border border-border/50 rounded-xl p-8 hover:border-border transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-text mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Engagement Timeline */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-4xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Engagement Timeline
            </motion.h2>

            <div className="relative">
              {/* Connecting line */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 border-b border-border/30"
              />

              <div className="flex justify-between">
                {phases.map((phase, index) => (
                  <motion.div
                    key={phase.label}
                    className="relative flex flex-col items-center pb-6"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                      delay: index * 0.1,
                    }}
                    viewport={{ once: true }}
                  >
                    {/* Vertical bar */}
                    <div className="h-12 w-[2px] bg-white/20 mb-4" />
                    <p className="text-sm font-semibold text-text">
                      {phase.label}
                    </p>
                    <p className="mt-1 text-sm text-text-secondary">
                      {phase.week}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline="Ready to audit your data?"
          description="We'll inventory your data sources and deliver a roadmap for AI-ready architecture. One-week discovery sprint to start."
          buttonLabel="Work With Us"
          buttonHref="/contact"
        />
      </div>
    </div>
  );
}
