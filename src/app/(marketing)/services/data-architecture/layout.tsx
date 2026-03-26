import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Architecture Consulting — Enable",
  description:
    "We audit your data sources, design schemas optimized for AI consumption, and build the API layer that MCP servers connect to.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
