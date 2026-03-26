import type { Metadata } from "next";
import { PhilosophyContent } from "./philosophy-content";

export const metadata: Metadata = {
  title: "Philosophy — Enable | MCP Integration Consultancy",
  description:
    "Our beliefs about how enterprise AI should work. Data stays yours, integrations ship with monitoring, and specificity beats impressiveness.",
};

export default function PhilosophyPage() {
  return <PhilosophyContent />;
}
