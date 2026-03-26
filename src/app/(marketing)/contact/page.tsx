import type { Metadata } from "next";
import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contact — Enable | MCP Integration Consultancy",
  description:
    "Start a conversation about your MCP integration needs. Fixed-scope proposals within one week.",
};

export default function ContactPage() {
  return <ContactContent />;
}
