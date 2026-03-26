import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Enable",
  description:
    "Terms of service for Enable. Read the terms governing use of our website and services.",
};

export default function TermsPage() {
  return (
    <article className="pt-32 pb-20 px-6">
      <div className="mx-auto max-w-prose">
        <h1 className="text-h1 font-semibold tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-sm text-text-muted mb-12">
          Last updated: March 1, 2026
        </p>

        <div className="space-y-8 text-text-secondary leading-relaxed">
          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Enable website and services, you
              agree to be bound by these Terms of Service and all applicable laws
              and regulations. If you do not agree with any of these terms, you
              are prohibited from using or accessing our services. These terms
              apply to all visitors, users, and others who access or use our
              services.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">Services</h2>
            <p>
              Enable provides MCP integration consulting, data architecture
              design, and enterprise AI workflow development services. All
              engagements are governed by a separate Statement of Work (SOW) that
              specifies scope, deliverables, timeline, and fees. These Terms of
              Service govern your use of our website and general interactions
              with our company. In the event of a conflict between these Terms
              and a signed SOW, the SOW shall take precedence.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Intellectual Property
            </h2>
            <p>
              All content on this website — including text, graphics, logos,
              icons, images, and software — is the property of Enable or its
              content suppliers and is protected by international copyright laws.
              You may not reproduce, distribute, modify, or create derivative
              works from any content on this site without our express written
              permission.
            </p>
            <p className="mt-3">
              For client engagements, intellectual property ownership is
              specified in the applicable Statement of Work. Unless otherwise
              agreed in writing, clients receive full ownership of custom code
              and integrations developed specifically for their engagement. Enable
              retains ownership of its pre-existing tools, frameworks, and
              methodologies.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, Enable
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or any loss of profits or
              revenues, whether incurred directly or indirectly, or any loss of
              data, use, goodwill, or other intangible losses resulting from your
              access to or use of (or inability to access or use) our services.
            </p>
            <p className="mt-3">
              In no event shall our total liability to you for all claims
              relating to our services exceed the amount paid by you to Enable
              during the twelve (12) months preceding the event giving rise
              to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Disclaimer of Warranties
            </h2>
            <p>
              Our services are provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis. Enable makes no warranties, express or
              implied, regarding the operation of our services or the
              information, content, or materials included therein. We disclaim
              all warranties, including but not limited to implied warranties of
              merchantability, fitness for a particular purpose, and
              non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Governing Law
            </h2>
            <p>
              These Terms of Service shall be governed by and construed in
              accordance with the laws of the State of Delaware, United States,
              without regard to its conflict of law provisions. Any disputes
              arising under or in connection with these terms shall be subject to
              the exclusive jurisdiction of the state and federal courts located
              in Delaware.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms of Service at any time.
              Changes will be posted on this page with an updated revision date.
              Your continued use of our services after any changes constitutes
              acceptance of the new terms. We encourage you to review this page
              periodically for any updates.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">Contact Us</h2>
            <p>
              If you have questions about these Terms of Service, please contact
              us at{" "}
              <a
                href="mailto:legal@enable.dev"
                className="text-accent hover:underline"
              >
                legal@enable.dev
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
