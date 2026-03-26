import type { CaseStudy } from "@/types/case-study";
import type { BlogPost } from "@/types/blog";

// Case study data (will be replaced with MDX loading later)
export function getCaseStudies(): CaseStudy[] {
  return caseStudies;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getBlogPosts(): BlogPost[] {
  return [];
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return undefined;
}

const caseStudies: CaseStudy[] = [
  {
    slug: "legal-compliance-mcp",
    title: "Regulatory Change Monitoring for a Regional Bank",
    vertical: "Legal & Compliance",
    summary: "Connected CFPB, OCC, and FDIC regulatory feeds to Claude via MCP, reducing compliance review time by 73%.",
    challenge: "A mid-tier regional bank's 25-person compliance team manually reviewed 200+ regulatory updates monthly across four federal agencies. Each update required cross-referencing against internal policies, a process taking 3-5 hours per update.",
    solution: "We built three MCP servers connecting CFPB, OCC, and FDIC public feeds directly to Claude. A fourth MCP server provided read-only access to the bank's internal policy database. Claude now surfaces relevant regulatory changes, cross-references them against existing policies, and drafts initial impact assessments for human review.",
    results: [
      { value: "73%", label: "Reduction in review time" },
      { value: "200+", label: "Updates processed monthly" },
      { value: "4", label: "MCP servers deployed" },
      { value: "6 weeks", label: "Total engagement" }
    ],
    testimonial: {
      quote: "Our compliance analysts now spend their time on judgment calls, not document retrieval. The MCP integration changed how we work.",
      author: "Sarah Okonkwo",
      role: "Chief Compliance Officer",
      company: "Regional Financial Institution"
    },
    duration: "6 weeks",
    dataSources: ["CFPB", "OCC", "FDIC", "Internal Policy DB"],
    publishedAt: "2025-11-15"
  },
  {
    slug: "patent-search-integration",
    title: "Patent Landscape Analysis for Fortune 500 R&D",
    vertical: "Patent & IP",
    summary: "Built MCP integrations connecting USPTO, EPO, and an internal patent database of 400K records to Claude for prior art search.",
    challenge: "A Fortune 500 R&D division spent 3 weeks per competitive analysis cycle. Their patent analysis team of 6 manually searched USPTO, EPO, and a custom PostgreSQL database of 400,000 patent records. Cross-referencing results across sources was entirely manual.",
    solution: "We deployed MCP servers for USPTO and EPO public APIs, plus a custom MCP server with read-only access to the PostgreSQL patent database. Claude searches all three sources simultaneously, identifies prior art overlaps, and generates structured landscape reports with citation links.",
    results: [
      { value: "85%", label: "Faster landscape analysis" },
      { value: "400K", label: "Patent records searchable" },
      { value: "3", label: "Data sources connected" },
      { value: "4 weeks", label: "Total engagement" }
    ],
    duration: "4 weeks",
    dataSources: ["USPTO", "EPO", "Custom PostgreSQL DB"],
    publishedAt: "2026-01-20"
  },
  {
    slug: "financial-research-pipeline",
    title: "SEC Filing Analysis for Investment Research",
    vertical: "Financial Research",
    summary: "Connected SEC EDGAR and internal trading data to Claude, enabling real-time earnings analysis and regulatory filing monitoring.",
    challenge: "An investment research team spent 4-6 hours per company analyzing quarterly SEC filings. They manually downloaded 10-Ks and 10-Qs from EDGAR, cross-referenced against internal trading data, and compiled summary reports. During earnings season, the backlog grew to 50+ companies.",
    solution: "We built an MCP server for SEC EDGAR that gives Claude direct access to filing search, document retrieval, and XBRL financial data. A second MCP server connects to the firm's internal research database. Claude now processes filings on arrival, extracts key financial metrics, compares against consensus estimates, and flags material changes.",
    results: [
      { value: "90%", label: "Faster filing analysis" },
      { value: "50+", label: "Companies per earnings cycle" },
      { value: "2", label: "MCP servers deployed" },
      { value: "5 weeks", label: "Total engagement" }
    ],
    testimonial: {
      quote: "We went from a 2-week backlog during earnings season to same-day coverage of every filing. The ROI was immediate.",
      author: "Michael Torres",
      role: "Head of Research",
      company: "Investment Research Firm"
    },
    duration: "5 weeks",
    dataSources: ["SEC EDGAR", "Internal Research DB"],
    publishedAt: "2026-02-28"
  }
];
