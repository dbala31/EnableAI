import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/sections/cta-section";
import { DataSourceGrid } from "@/components/sections/data-source-grid";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Financial Research AI — Enable",
  description:
    "SEC filing analysis, earnings research, and market data aggregation — Claude reads your financial data sources directly via MCP.",
};

const useCases = [
  {
    title: "Earnings Analysis",
    description:
      "Claude reads earnings call transcripts, financial statements, and analyst reports in real time via MCP, extracting key metrics, sentiment shifts, and guidance changes. The analysis highlights revenue surprises, margin trends, and forward-looking statements — structured for immediate consumption by your research team.",
    dataSources: ["SEC EDGAR", "Bloomberg API", "Earnings Transcripts"],
    capability: "Extraction & Sentiment Analysis",
  },
  {
    title: "SEC Filing Monitoring",
    description:
      "Claude monitors SEC EDGAR for new filings across your coverage universe, analyzing 10-Ks, 10-Qs, 8-Ks, and proxy statements as they publish. MCP connections enable real-time reading of filing content — surfacing material disclosures, risk factor changes, and insider transactions within minutes of publication.",
    dataSources: ["SEC EDGAR", "Company Watch Lists", "Filing Archives"],
    capability: "Real-Time Monitoring & Material Change Detection",
  },
  {
    title: "Market Data Aggregation",
    description:
      "Claude aggregates data from Bloomberg, FactSet, alternative data providers, and internal trading systems into unified research views. MCP integrations give Claude read-only access to multiple data sources simultaneously — eliminating manual data pulls and ensuring your analysis reflects the latest available information.",
    dataSources: ["Bloomberg API", "FactSet", "Alternative Data Providers"],
    capability: "Multi-Source Aggregation & Normalization",
  },
  {
    title: "Financial Modeling Inputs",
    description:
      "Claude extracts and structures the raw inputs your analysts need for financial models — revenue segments, cost breakdowns, capital expenditure plans, and management guidance. Data flows directly from SEC filings and earnings transcripts into standardized formats compatible with your existing modeling workflows.",
    dataSources: ["SEC EDGAR", "FactSet", "Internal Trading Systems"],
    capability: "Data Structuring & Model Input Generation",
  },
];

const dataSources = [
  { name: "SEC EDGAR" },
  { name: "Bloomberg API" },
  { name: "FactSet" },
  { name: "Internal Trading Systems" },
  { name: "Alternative Data Providers" },
];

export default function FinancialVerticalPage() {
  return (
    <>
      <PageHeader
        title="Financial Research"
        description="SEC filing analysis, earnings research, and market data aggregation — Claude reads your financial data sources directly via MCP."
      />

      {/* Use Cases */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-h2 font-semibold mb-2">Use Cases</h2>
          <p className="text-text-secondary mb-8">
            How Claude transforms financial research workflows when connected to
            your market data and filing systems via MCP.
          </p>
          <div className="space-y-6">
            {useCases.map((useCase) => (
              <Card key={useCase.title}>
                <CardHeader>
                  <CardTitle>{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-secondary mb-4">
                    {useCase.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div>
                      <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
                        Data Sources
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {useCase.dataSources.map((source) => (
                          <Badge key={source} variant="outline">
                            {source}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
                        Claude Capability
                      </span>
                      <div className="mt-1">
                        <Badge>{useCase.capability}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-h2 font-semibold mb-2">
            Data Sources We Connect
          </h2>
          <p className="text-text-secondary mb-4">
            MCP servers we build to give Claude secure, read-only access to
            financial data platforms and internal systems.
          </p>
          <DataSourceGrid sources={dataSources} />
        </div>
      </section>

      {/* Case Study Teaser */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <Card className="bg-accent-muted/5">
            <CardHeader>
              <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
                Case Study
              </span>
              <CardTitle>
                Financial Research Pipeline MCP Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary mb-4">
                See how a mid-market investment firm automated 75% of their
                earnings analysis workflow using Claude-powered MCP integrations
                with SEC EDGAR, Bloomberg, and internal portfolio systems.
              </p>
              <Link
                href="/case-studies/financial-research-pipeline"
                className="text-accent hover:underline inline-flex items-center gap-1 text-sm"
              >
                Read the case study &rarr;
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <CTASection
        headline="Talk to our financial data integration team"
        description="We'll map your financial data sources, design the MCP architecture, and deliver a fixed-scope proposal within one week."
        buttonLabel="Schedule a Call"
        buttonHref="/contact"
      />
    </>
  );
}
