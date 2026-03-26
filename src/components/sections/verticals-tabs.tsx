"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

const verticals = [
  {
    value: "legal",
    label: "Legal & Compliance",
    bullets: [
      "Automated contract analysis and clause extraction across thousands of documents",
      "Real-time regulatory change monitoring with AI-powered impact assessment",
      "Compliance workflow automation with full audit trail",
      "Multi-jurisdictional legal research in seconds, not hours",
    ],
    caseStudy:
      "A Fortune 500 firm reduced contract review time by 73% and achieved 99.2% accuracy on clause extraction using our MCP-powered pipeline.",
    caseStudyHref: "/case-studies/legal-compliance",
  },
  {
    value: "patent",
    label: "Patent & IP",
    bullets: [
      "Prior art search across 140M+ patent documents with semantic matching",
      "Automated patent landscape mapping and competitive intelligence",
      "Claim drafting assistance with freedom-to-operate analysis",
    ],
    caseStudy:
      "An IP firm cut prior art search time by 85% and uncovered 3x more relevant references compared to traditional keyword search.",
    caseStudyHref: "/case-studies/patent-ip",
  },
  {
    value: "financial",
    label: "Financial Research",
    bullets: [
      "Earnings call analysis with sentiment tracking and trend detection",
      "SEC filing extraction and cross-referencing at scale",
      "Risk factor monitoring with automated alert generation",
      "Portfolio-level document intelligence across filings, news, and reports",
    ],
    caseStudy:
      "A hedge fund integrated 12 data sources through MCP connectors, reducing research turnaround from 4 days to 6 hours.",
    caseStudyHref: "/case-studies/financial-research",
  },
] as const;

export function VerticalsTabs() {
  const [activeTab, setActiveTab] = useState(verticals[0].value);

  return (
    <section className="bg-surface/50 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-8 text-center text-h2 font-semibold text-text">
          Industries We Serve
        </h2>

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as typeof activeTab)}
          className="w-full"
        >
          <TabsList className="mx-auto flex w-fit">
            {verticals.map((v) => (
              <TabsTrigger key={v.value} value={v.value}>
                {v.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 min-h-[280px]">
            <AnimatePresence mode="wait">
              {verticals.map(
                (v) =>
                  activeTab === v.value && (
                    <TabsContent key={v.value} value={v.value} forceMount>
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <ul className="space-y-3">
                          {v.bullets.map((bullet, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-text-secondary"
                            >
                              <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 rounded-lg border border-border bg-background p-4">
                          <p className="text-sm text-text-secondary italic">
                            {v.caseStudy}
                          </p>
                          <Link
                            href={v.caseStudyHref}
                            className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                          >
                            View case study &rarr;
                          </Link>
                        </div>
                      </motion.div>
                    </TabsContent>
                  )
              )}
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
