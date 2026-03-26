import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Industry Verticals — Enable | MCP Integration Consultancy",
  description:
    "We specialize in legal, patent, and financial verticals where AI-powered research creates measurable ROI.",
};

const verticals = [
  {
    name: "Legal & Compliance",
    href: "/verticals/legal",
    description:
      "Regulatory research, contract analysis, and compliance monitoring powered by Claude with direct MCP connections to your legal data sources. We build integrations that let Claude read case law, regulatory updates, and internal policy documents in real time — reducing research hours by up to 70%.",
    useCases: [
      "Automated regulatory change monitoring across CFPB, OCC, and FDIC feeds",
      "Contract clause extraction and risk scoring from SharePoint document libraries",
      "Compliance audit preparation with AI-generated gap analysis summaries",
    ],
  },
  {
    name: "Patent & IP Research",
    href: "/verticals/patent",
    description:
      "Prior art search, patent landscape analysis, and competitive IP monitoring powered by Claude with direct access to USPTO, EPO, and your internal patent databases. Our MCP integrations reduce prior art search time from weeks to hours while improving coverage across global patent offices.",
    useCases: [
      "Comprehensive prior art search across USPTO, EPO, and WIPO databases",
      "Patent landscape mapping with automated competitive intelligence reports",
      "Freedom-to-operate analysis with real-time claim-by-claim comparison",
    ],
  },
  {
    name: "Financial Research",
    href: "/verticals/financial",
    description:
      "SEC filing analysis, earnings research, and market data aggregation where Claude reads your financial data sources directly via MCP. Our integrations connect Claude to Bloomberg, FactSet, SEC EDGAR, and internal trading systems — turning days of manual research into minutes of structured analysis.",
    useCases: [
      "Earnings call analysis with automated sentiment scoring and key metric extraction",
      "SEC filing monitoring with real-time alerts on material disclosures",
      "Multi-source market data aggregation for investment thesis generation",
    ],
  },
];

export default function VerticalsPage() {
  return (
    <>
      <PageHeader
        title="Industry Verticals"
        description="We specialize in three verticals where AI-powered research creates measurable ROI."
      />
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl space-y-8">
          {verticals.map((vertical, index) => (
            <div
              key={vertical.href}
              className={`rounded-lg border border-border p-8 ${
                index === 0
                  ? "bg-accent-muted/5"
                  : index === 1
                    ? "bg-accent-muted/[0.03]"
                    : "bg-accent-muted/[0.07]"
              }`}
            >
              <h2 className="text-h2 font-semibold mb-4">{vertical.name}</h2>
              <p className="text-text-secondary mb-6">
                {vertical.description}
              </p>
              <h3 className="text-sm font-medium text-text-muted mb-3 uppercase tracking-wide">
                Key Use Cases
              </h3>
              <ul className="space-y-2 mb-6">
                {vertical.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="text-sm text-text-secondary flex items-start gap-2"
                  >
                    <span className="text-accent mt-1">&bull;</span>
                    {useCase}
                  </li>
                ))}
              </ul>
              <Link
                href={vertical.href}
                className="text-accent hover:underline inline-flex items-center gap-1 text-sm"
              >
                Explore {vertical.name} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>
      <CTASection
        headline="Ready to connect your data to Claude?"
        description="Tell us about your industry, your data sources, and your research bottlenecks. We'll design the MCP integration that fits."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
      />
    </>
  );
}
