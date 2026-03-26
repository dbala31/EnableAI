import Link from "next/link";

const servicesLinks = [
  { href: "/services/mcp-integration", label: "MCP Integration" },
  { href: "/services/data-architecture", label: "Data Architecture" },
  { href: "/services/ai-workflows", label: "AI Workflows" },
] as const;

const companyLinks = [
  { href: "/approach", label: "Approach" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
] as const;

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-text">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-text-secondary transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background px-6 py-12">
      <nav
        aria-label="Footer navigation"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3"
      >
        <FooterLinkGroup title="Services" links={servicesLinks} />
        <FooterLinkGroup title="Company" links={companyLinks} />
        <FooterLinkGroup title="Legal" links={legalLinks} />
      </nav>

      <div className="mx-auto mt-8 max-w-7xl border-t border-border pt-6">
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-text-muted sm:flex-row">
          <span>&copy; {currentYear} Enable. All rights reserved.</span>
          <span>Built with Claude</span>
        </div>
      </div>
    </footer>
  );
}
