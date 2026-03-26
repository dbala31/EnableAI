import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Enable — MCP Integration Stacks for Enterprise AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#e0e0e0",
            marginBottom: 24,
            fontWeight: 600,
          }}
        >
          Enable
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: "#ededef",
            textAlign: "center",
            lineHeight: 1.2,
            maxWidth: 900,
          }}
        >
          MCP Integration Stacks for Enterprise AI
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#9494a0",
            textAlign: "center",
            marginTop: 24,
            maxWidth: 700,
          }}
        >
          Custom Model Context Protocol integrations for legal, patent, and
          financial research teams.
        </div>
      </div>
    ),
    { ...size }
  );
}
