import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Enable | MCP Integration Consultancy",
  description:
    "MCP integration stacks, data architecture consulting, and enterprise AI workflow design. Fixed-scope engagements.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
