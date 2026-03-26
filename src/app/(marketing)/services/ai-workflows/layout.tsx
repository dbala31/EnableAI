import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise AI Workflow Design — Enable",
  description:
    "Multi-step Claude workflows with human-in-the-loop review, compliance guardrails, and audit logging for regulated industries.",
};

export default function AIWorkflowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
