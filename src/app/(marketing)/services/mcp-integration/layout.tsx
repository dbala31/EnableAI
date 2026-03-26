import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MCP Integration Stacks — Enable",
  description:
    "Custom MCP servers connecting your data sources to Claude. Secure, read-only, deployed in your infrastructure.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
