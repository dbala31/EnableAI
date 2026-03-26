import type { Metadata } from "next";
import { inter, geistMono } from "@/lib/fonts";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { NavigationBar } from "@/components/layout/navigation-bar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://enable.dev"),
  title: "Enable — MCP Integration Stacks for Enterprise AI",
  description:
    "Custom Model Context Protocol integrations connecting enterprise data sources to Claude. Specialized in legal, patent, and financial research verticals.",
  openGraph: {
    title: "Enable — MCP Integration Stacks for Enterprise AI",
    description:
      "Custom Model Context Protocol integrations connecting enterprise data sources to Claude.",
    siteName: "Enable",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="bg-background text-text font-sans antialiased">
        <SkipToContent targetId="main" />
        <NavigationBar />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
