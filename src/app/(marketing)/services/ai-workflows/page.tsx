"use client";

import { motion } from "motion/react";
import { CTASection } from "@/components/sections/cta-section";

const steps = [
  {
    number: "01",
    title: "Workflow Mapping",
    description:
      "We shadow your team to map existing workflows. We identify where Claude can automate and where humans must stay in the loop.",
  },
  {
    number: "02",
    title: "Prompt Design",
    description:
      "Production-grade prompts with structured outputs, tool-use patterns, and guardrails. Tested against edge cases before deployment.",
  },
  {
    number: "03",
    title: "Integration Build",
    description:
      "The orchestration layer that chains Claude calls, manages state, routes outputs for human review, and logs every decision.",
  },
  {
    number: "04",
    title: "Validation Setup",
    description:
      "Output validation rules, compliance checks, and quality scoring. Every Claude response is verified before reaching end users.",
  },
];

const capabilities = [
  {
    title: "Prompt Engineering",
    description:
      "Production-grade prompts with structured outputs, few-shot examples, and guardrails. Version-controlled and documented.",
  },
  {
    title: "Multi-Step Workflows",
    description:
      "Orchestrated Claude workflows that chain tool calls, manage context across steps, and handle branching logic.",
  },
  {
    title: "Human-in-the-Loop Review",
    description:
      "Configurable review gates where designated reviewers approve, reject, or modify Claude's outputs before they proceed.",
  },
  {
    title: "Output Validation",
    description:
      "Rule-based and model-based validation checking every response for accuracy, completeness, and regulatory compliance.",
  },
];

const industries = [
  {
    title: "Financial Services",
    description:
      "SEC compliance, audit trails, and approval workflows for research reports and regulatory filings.",
  },
  {
    title: "Legal & IP",
    description:
      "Privilege-aware workflows, citation verification, and human-reviewed outputs for patent analysis and contract review.",
  },
  {
    title: "Healthcare",
    description:
      "HIPAA-compliant data handling, clinical accuracy validation, and peer-review gates for medical research.",
  },
];

export default function AIWorkflowsPage() {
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
            Enterprise AI Workflow Design
          </motion.h1>
          <motion.p
            className="mt-6 text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Multi-step Claude workflows with human-in-the-loop review,
            compliance guardrails, and audit logging.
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
                The Workflow Challenge
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                Ad-hoc Claude usage is helpful but unpredictable. Without
                structured workflows, every team member prompts differently,
                outputs vary wildly, and there&apos;s no audit trail. Regulated
                industries can&apos;t operate this way.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-text mb-4">
                Structured by Design
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                We design repeatable, auditable Claude workflows with defined
                inputs, structured outputs, human review gates, and compliance
                checks. Your team gets consistent results every time, with full
                traceability.
              </p>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              How It Works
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

        {/* Capabilities */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              What We Build
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  className="bg-surface/50 border border-border/50 rounded-xl p-8 hover:border-border transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-text mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {cap.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-text text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Built for Regulated Industries
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {industries.map((ind, i) => (
                <motion.div
                  key={ind.title}
                  className="bg-surface/50 border border-border/50 rounded-xl p-8 hover:border-border transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-text mb-3">
                    {ind.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {ind.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline="Ready to design your workflow?"
          description="We'll map your existing processes and deliver a workflow design with compliance guardrails built in."
          buttonLabel="Work With Us"
          buttonHref="/contact"
        />
      </div>
    </div>
  );
}
