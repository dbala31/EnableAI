import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/sections/cta-section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getCaseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies — Enable",
  description:
    "How we've helped engineering teams ship Claude-powered features with MCP integrations.",
};

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies().sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <>
      <PageHeader
        title="Case Studies"
        description="How we've helped engineering teams ship Claude-powered features."
      />

      <section className="pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <Card key={cs.slug} className="border-l-4 border-accent">
                <CardHeader>
                  <Badge className="w-fit">{cs.vertical}</Badge>
                  <CardTitle className="mt-2">{cs.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-secondary">{cs.summary}</p>
                  {cs.results[0] && (
                    <p className="mt-4 text-2xl font-semibold text-accent">
                      {cs.results[0].value}{" "}
                      <span className="text-sm font-normal text-text-secondary">
                        {cs.results[0].label}
                      </span>
                    </p>
                  )}
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="text-sm text-accent hover:underline inline-flex items-center gap-1"
                  >
                    Read case study &rarr;
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to see similar results?"
        description="We'll map your data sources, design the integration architecture, and give you a fixed-scope proposal within one week."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
      />
    </>
  );
}
