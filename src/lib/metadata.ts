const FIRM_NAME = "Enable";

export function createMetadata(params: { title: string; description: string; path?: string }) {
  const url = `https://enable.dev${params.path || ""}`;
  return {
    title: `${params.title} — ${FIRM_NAME} | MCP Integration Consultancy`,
    description: params.description,
    openGraph: {
      title: params.title,
      description: params.description,
      url,
      siteName: FIRM_NAME,
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: params.title,
      description: params.description,
    },
  };
}
