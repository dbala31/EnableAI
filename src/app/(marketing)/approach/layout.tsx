import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Approach — Enable",
  description:
    "A repeatable methodology for scoping, building, and deploying MCP integrations.",
};

export default function ApproachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
