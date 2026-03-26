import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { StatBlock } from "@/components/sections/stat-block";
import { TestimonialBlock } from "@/components/sections/testimonial-block";
import { RelatedContent } from "@/components/sections/related-content";
import { CTASection } from "@/components/sections/cta-section";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const caseStudies = getCaseStudies();
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) {
    return { title: "Case Study Not Found — Enable" };
  }

  return {
    title: `${cs.title} — Enable`,
    description: cs.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) {
    notFound();
  }

  const relatedCaseStudies = getCaseStudies()
    .filter((other) => other.slug !== cs.slug)
    .map((other) => ({
      title: other.title,
      description: other.summary,
      href: `/case-studies/${other.slug}`,
      tag: other.vertical,
    }));

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-8 px-6">
        <div className="mx-auto max-w-3xl">
          <Badge className="mb-4">{cs.vertical}</Badge>
          <h1 className="text-h1 font-semibold tracking-tight">{cs.title}</h1>
          <p className="mt-4 max-w-2xl text-body-lg text-text-secondary">
            {cs.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-text-secondary">
            <span>
              <span className="font-medium text-text">Duration:</span>{" "}
              {cs.duration}
            </span>
            {cs.results[0] && (
              <span>
                <span className="font-medium text-text">
                  {cs.results[0].label}:
                </span>{" "}
                <span className="text-accent font-semibold">
                  {cs.results[0].value}
                </span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-12 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-h2 font-semibold mb-4">The Challenge</h2>
          <p className="text-text-secondary leading-relaxed">{cs.challenge}</p>
        </div>
      </section>

      {/* Solution */}
      <section className="py-12 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-h2 font-semibold mb-4">Our Solution</h2>
          <p className="text-text-secondary leading-relaxed">{cs.solution}</p>
        </div>
      </section>

      {/* Results */}
      <section className="px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-h2 font-semibold mb-4">Results</h2>
          <StatBlock stats={cs.results} />
        </div>
      </section>

      {/* Testimonial */}
      {cs.testimonial && (
        <section className="px-6">
          <div className="mx-auto max-w-3xl">
            <TestimonialBlock
              quote={cs.testimonial.quote}
              author={cs.testimonial.author}
              role={cs.testimonial.role}
              company={cs.testimonial.company}
            />
          </div>
        </section>
      )}

      {/* Related Case Studies */}
      {relatedCaseStudies.length > 0 && (
        <section className="px-6">
          <div className="mx-auto max-w-5xl">
            <RelatedContent
              title="More Case Studies"
              items={relatedCaseStudies}
            />
          </div>
        </section>
      )}

      {/* CTA */}
      <CTASection
        headline="Ready to see similar results?"
        description="We'll map your data sources, design the integration architecture, and give you a fixed-scope proposal within one week."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
      />
    </>
  );
}
