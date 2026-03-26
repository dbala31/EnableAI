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
  title: "Legal & Compliance AI — Enable",
  description:
    "Claude-powered regulatory research, contract analysis, and compliance monitoring connected directly to your legal data sources via MCP.",
};

const useCases = [
  {
    title: "Regulatory Change Monitoring",
    description:
      "Claude monitors CFPB, OCC, and FDIC feeds in real time, summarizing regulatory updates and flagging changes that affect your organization. Automated alerts replace manual review of hundreds of pages of federal register notices, ensuring your compliance team never misses a critical update.",
    dataSources: ["CFPB", "OCC", "FDIC", "Federal Register"],
    capability: "Summarization & Impact Assessment",
  },
  {
    title: "Contract Clause Extraction",
    description:
      "MCP connects Claude directly to your SharePoint document libraries and internal DMS. Claude identifies risk clauses, non-standard terms, and deviation from playbook language across thousands of contracts — surfacing the provisions that matter most for review.",
    dataSources: ["SharePoint", "Internal DMS", "DocuSign"],
    capability: "Clause Identification & Risk Scoring",
  },
  {
    title: "Compliance Audit Preparation",
    description:
      "Claude reads your internal controls database and regulatory requirements simultaneously, generating audit-ready summaries that map controls to obligations. Reduces audit prep time by up to 60% while improving documentation quality and consistency across business units.",
    dataSources: ["Internal Controls DB", "Regulatory Requirements", "GRC Platform"],
    capability: "Cross-Reference & Report Generation",
  },
  {
    title: "Policy Gap Analysis",
    description:
      "When regulations change, Claude cross-references the updates against your internal policies to identify gaps. The analysis surfaces specific policy sections that need revision, prioritized by compliance risk level and implementation deadline.",
    dataSources: ["Regulatory Updates", "Internal Policy Repository", "Compliance Calendar"],
    capability: "Gap Detection & Prioritization",
  },
];

const dataSources = [
  { name: "Westlaw" },
  { name: "LexisNexis" },
  { name: "SEC EDGAR" },
  { name: "CFPB" },
  { name: "State Regulatory DBs" },
  { name: "SharePoint" },
  { name: "Internal DMS" },
];

export default function LegalVerticalPage() {
  return (
    <>
      <PageHeader
        title="Legal & Compliance"
        description="Claude-powered regulatory research, contract analysis, and compliance monitoring — connected directly to your legal data sources."
      />

      {/* Use Cases */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-h2 font-semibold mb-2">Use Cases</h2>
          <p className="text-text-secondary mb-8">
            How Claude transforms legal and compliance workflows when connected
            to your data via MCP.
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
            legal and compliance data.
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
                Legal & Compliance MCP Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary mb-4">
                See how a regulated financial institution reduced compliance
                research time by 65% with Claude-powered MCP integrations
                connected to Westlaw, internal policy databases, and regulatory
                feeds.
              </p>
              <Link
                href="/case-studies/legal-compliance-mcp"
                className="text-accent hover:underline inline-flex items-center gap-1 text-sm"
              >
                Read the case study &rarr;
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <CTASection
        headline="Talk to our compliance integration team"
        description="We'll audit your legal data sources, design the MCP architecture, and deliver a fixed-scope proposal within one week."
        buttonLabel="Schedule a Call"
        buttonHref="/contact"
      />
    </>
  );
}
