import type { MetadataRoute } from "next";

const BASE_URL = "https://enable.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/services",
    "/services/mcp-integration",
    "/services/data-architecture",
    "/services/ai-workflows",
    "/verticals",
    "/verticals/legal",
    "/verticals/patent",
    "/verticals/financial",
    "/case-studies",
    "/approach",
    "/about",
    "/contact",
    "/blog",
    "/privacy",
    "/terms",
  ];

  const caseStudySlugs = [
    "legal-compliance-mcp",
    "patent-search-integration",
    "financial-research-pipeline",
  ];

  const blogSlugs = [
    "what-is-mcp",
    "building-mcp-servers",
    "claude-enterprise-workflows",
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...caseStudySlugs.map((slug) => ({
      url: `${BASE_URL}/case-studies/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogSlugs.map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
