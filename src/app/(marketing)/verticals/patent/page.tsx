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
  title: "Patent & IP Research AI — Enable",
  description:
    "Prior art search, patent landscape analysis, and competitive IP monitoring powered by Claude with direct access to USPTO, EPO, and your internal patent databases.",
};

const useCases = [
  {
    title: "Prior Art Search",
    description:
      "Claude searches USPTO, EPO, and WIPO databases simultaneously, analyzing patent claims, specifications, and prosecution histories to identify relevant prior art. MCP connections let Claude read patent documents directly — no manual downloading or formatting required — covering more ground in hours than a team covers in weeks.",
    dataSources: ["USPTO", "EPO", "WIPO", "Google Patents"],
    capability: "Multi-Database Search & Relevance Ranking",
  },
  {
    title: "Patent Landscape Analysis",
    description:
      "Claude maps the competitive patent landscape by analyzing filing trends, claim scope, and assignee portfolios across multiple jurisdictions. The analysis identifies white space opportunities, crowded technology areas, and potential licensing targets — delivered as structured reports your IP team can act on immediately.",
    dataSources: ["USPTO", "EPO", "PatSnap", "Internal Patent DB"],
    capability: "Trend Analysis & Portfolio Mapping",
  },
  {
    title: "Freedom-to-Operate Analysis",
    description:
      "Claude performs claim-by-claim comparison between your product features and active patents in the relevant technology space. MCP integrations provide real-time access to patent status, prosecution history, and claim amendments — ensuring your FTO analysis reflects the most current patent landscape.",
    dataSources: ["USPTO", "EPO", "WIPO", "Product Specifications"],
    capability: "Claim Comparison & Risk Assessment",
  },
  {
    title: "Competitive IP Monitoring",
    description:
      "Claude monitors new patent filings and published applications from competitors, technology areas, and specific inventors. Automated alerts surface relevant filings within days of publication, with AI-generated summaries that highlight claim scope, potential overlap, and strategic implications for your portfolio.",
    dataSources: ["USPTO", "EPO", "PatSnap", "Competitor Watch Lists"],
    capability: "Real-Time Monitoring & Alert Generation",
  },
];

const dataSources = [
  { name: "USPTO" },
  { name: "EPO" },
  { name: "WIPO" },
  { name: "PatSnap" },
  { name: "Internal Patent Databases" },
];

export default function PatentVerticalPage() {
  return (
    <>
      <PageHeader
        title="Patent & IP Research"
        description="Prior art search, patent landscape analysis, and competitive IP monitoring — powered by Claude with direct access to USPTO, EPO, and your internal patent databases."
      />

      {/* Use Cases */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-h2 font-semibold mb-2">Use Cases</h2>
          <p className="text-text-secondary mb-8">
            How Claude accelerates patent and IP research when connected to
            global patent databases via MCP.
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
            patent and IP databases worldwide.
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
                Patent Search MCP Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary mb-4">
                See how a Fortune 500 technology company reduced prior art search
                time by 80% and improved coverage across three patent offices
                using Claude-powered MCP integrations with USPTO, EPO, and
                internal patent databases.
              </p>
              <Link
                href="/case-studies/patent-search-integration"
                className="text-accent hover:underline inline-flex items-center gap-1 text-sm"
              >
                Read the case study &rarr;
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <CTASection
        headline="Talk to our patent integration team"
        description="We'll map your patent data sources, design the MCP architecture, and deliver a fixed-scope proposal within one week."
        buttonLabel="Schedule a Call"
        buttonHref="/contact"
      />
    </>
  );
}
