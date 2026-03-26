import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Enable",
  description:
    "Privacy policy for Enable. Learn how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <article className="pt-32 pb-20 px-6">
      <div className="mx-auto max-w-prose">
        <h1 className="text-h1 font-semibold tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-text-muted mb-12">
          Last updated: March 1, 2026
        </p>

        <div className="space-y-8 text-text-secondary leading-relaxed">
          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Data Collection
            </h2>
            <p>
              We collect information you provide directly to us, such as when
              you fill out our contact form, request a consultation, or
              communicate with us via email. This includes your name, email
              address, company name, job title, and the content of your
              messages.
            </p>
            <p className="mt-3">
              We also collect certain information automatically when you visit
              our website, including your IP address, browser type, operating
              system, referring URLs, and pages viewed. This data is collected
              through server logs and analytics tools to help us understand how
              visitors use our site.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Respond to your inquiries and provide requested services</li>
              <li>Send you technical and administrative information</li>
              <li>
                Communicate with you about services, updates, and promotional
                materials (with your consent)
              </li>
              <li>
                Analyze usage patterns to improve our website and services
              </li>
              <li>Detect, prevent, and address technical issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">Cookies</h2>
            <p>
              Our website uses cookies and similar tracking technologies to
              enhance your browsing experience. Essential cookies are required
              for the site to function properly. Analytics cookies help us
              understand how visitors interact with the site. You can control
              cookie preferences through your browser settings. Disabling
              certain cookies may limit your ability to use some features of our
              website.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Third-Party Services
            </h2>
            <p>
              We may share your information with third-party service providers
              who assist us in operating our website, conducting our business, or
              servicing you. These providers include hosting services, analytics
              platforms, email delivery services, and customer relationship
              management tools. All third-party providers are contractually
              obligated to protect your data and use it only for the purposes we
              specify.
            </p>
            <p className="mt-3">
              We do not sell, trade, or otherwise transfer your personally
              identifiable information to outside parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Data Retention
            </h2>
            <p>
              We retain your personal information for as long as necessary to
              fulfill the purposes for which it was collected, including
              satisfying legal, accounting, or reporting requirements. Contact
              form submissions are retained for up to 24 months after the last
              interaction. Analytics data is retained in aggregated,
              anonymized form indefinitely.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">
              Your Rights
            </h2>
            <p>
              Depending on your jurisdiction, you may have the right to access,
              correct, delete, or port your personal data. You may also have the
              right to object to or restrict certain processing of your data. To
              exercise any of these rights, please contact us using the
              information below.
            </p>
          </section>

          <section>
            <h2 className="text-h3 font-medium text-text mb-3">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or our data
              practices, please contact us at{" "}
              <a
                href="mailto:privacy@enable.dev"
                className="text-accent hover:underline"
              >
                privacy@enable.dev
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
