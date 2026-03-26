"use client";

import Link from "next/link";
import { Cable, Database, Workflow } from "lucide-react";
import { motion } from "motion/react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { CTASection } from "@/components/sections/cta-section";
import type { LucideIcon } from "lucide-react";

interface ServiceData {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  href: string;
}

const services: ServiceData[] = [
  {
    number: "01",
    icon: Cable,
    title: "MCP Integration Stacks",
    description:
      "Custom MCP servers that give Claude secure, read-only access to your databases, document stores, and SaaS platforms. Deployed in your infrastructure.",
    features: [
      "Custom MCP servers",
      "Data source audit",
      "Deployment & monitoring",
      "Documentation",
    ],
    href: "/services/mcp-integration",
  },
  {
    number: "02",
    icon: Database,
    title: "Data Architecture",
    description:
      "We audit your data sources, design schemas optimized for AI consumption, and build the API layer that MCP servers connect to.",
    features: [
      "Source inventory",
      "Schema design",
      "API patterns",
      "Data normalization",
    ],
    href: "/services/data-architecture",
  },
  {
    number: "03",
    icon: Workflow,
    title: "AI Workflow Design",
    description:
      "Multi-step Claude workflows with human-in-the-loop review, compliance guardrails, and audit logging for regulated industries.",
    features: [
      "Prompt engineering",
      "Multi-step workflows",
      "Human review systems",
      "Compliance validation",
    ],
    href: "/services/ai-workflows",
  },
];

export default function ServicesPage() {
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
        {/* Page header */}
        <header className="pt-40 pb-16 px-6 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-semibold tracking-tight text-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Services
          </motion.h1>
          <motion.p
            className="mt-6 text-text-secondary text-lg max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Three specializations. One goal: connect your data to Claude so your
            team can work faster.
          </motion.p>
        </header>

        {/* Service sections */}
        {services.map((service) => (
          <motion.section
            key={service.href}
            className="relative py-24 px-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mx-auto max-w-5xl relative">
              {/* Large background number */}
              <span className="absolute -top-8 left-0 text-8xl font-semibold text-white/5 select-none pointer-events-none leading-none">
                {service.number}
              </span>

              <div className="relative pt-12">
                {/* Icon + Title */}
                <div className="flex items-center gap-4 mb-6">
                  <service.icon
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                  />
                  <h2 className="text-h2 font-semibold text-text">
                    {service.title}
                  </h2>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-lg leading-relaxed max-w-2xl mb-10">
                  {service.description}
                </p>

                {/* What's included grid */}
                <p className="text-sm font-medium text-text-secondary/60 uppercase tracking-widest mb-4">
                  What&apos;s included
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="border border-border/50 rounded-lg p-4 bg-surface/50"
                    >
                      <span className="text-sm text-text-secondary">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA button */}
                <Link href={service.href}>
                  <LiquidButton size="lg">Explore</LiquidButton>
                </Link>
              </div>
            </div>
          </motion.section>
        ))}

        {/* Bottom CTA */}
        <CTASection
          headline="Work with us"
          description="Tell us about your data sources. We'll come back with a plan."
          buttonLabel="Work With Us"
          buttonHref="/contact"
        />
      </div>
    </div>
  );
}
