"use client";

import { motion } from "motion/react";
import { CTASection } from "@/components/sections/cta-section";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We reverse-engineer your data architecture from public sources before the first call.",
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "We map every data source and define the MCP server topology.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our engineers build MCP servers, write tests, and document every endpoint.",
  },
  {
    number: "04",
    title: "Deploy",
    description:
      "We deploy to your infrastructure and run end-to-end validation.",
  },
  {
    number: "05",
    title: "Monitor",
    description:
      "Every integration ships with logging, alerting, and usage dashboards.",
  },
];

const differentiators = [
  {
    title: "We do our homework",
    description:
      "We reverse-engineer your data architecture from public sources \u2014 your API docs, job postings, tech blog. By the first meeting, we have a draft integration plan.",
  },
  {
    title: "Fixed scope, fixed price",
    description:
      "One-week discovery produces a fixed-scope proposal. You know what you\u2019re getting and what it costs before we write a line of code.",
  },
  {
    title: "Monitoring included",
    description:
      "Every integration ships with logging, error alerting, and usage dashboards. We monitor for 30 days post-launch.",
  },
];

const phases = [
  { week: "Week 1", label: "Discovery" },
  { week: "Weeks 2\u20133", label: "Design" },
  { week: "Weeks 3\u20135", label: "Build" },
  { week: "Week 6", label: "Deploy" },
];

export default function ApproachPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-20">
        {/* Subtle grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                rgba(255,255,255,0.03) 0px,
                rgba(255,255,255,0.03) 1px,
                transparent 1px,
                transparent 60px
              ),
              repeating-linear-gradient(
                90deg,
                rgba(255,255,255,0.03) 0px,
                rgba(255,255,255,0.03) 1px,
                transparent 1px,
                transparent 60px
              )
            `,
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <motion.h1
            className="text-5xl font-semibold tracking-tight text-text md:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Our Approach
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            A repeatable methodology for scoping, building, and deploying MCP
            integrations.
          </motion.p>
        </div>
      </section>

      {/* 5-Step Methodology */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-3xl font-semibold text-text text-center mb-16"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Methodology
          </motion.h2>

          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-0">
            {/* Connecting line — desktop only */}
            <div
              aria-hidden="true"
              className="absolute top-8 left-0 right-0 hidden md:block border-t border-border/30"
            />

            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative px-5 py-6 md:py-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >
                <span className="block text-4xl font-semibold text-white/10">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-medium text-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-3xl font-semibold text-text text-center mb-16"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            What Makes Us Different
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                className="rounded-xl border border-border/50 bg-surface/50 p-8 transition-colors hover:border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-medium text-text">{item.title}</h3>
                <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Timeline */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <motion.h2
            className="text-3xl font-semibold text-text text-center mb-16"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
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
        headline="Ready to start?"
        description="Tell us about your data sources. We'll come back with a fixed-scope proposal in one week."
        buttonLabel="Work With Us"
        buttonHref="/contact"
      />
    </>
  );
}
