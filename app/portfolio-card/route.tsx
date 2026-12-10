import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "#080c17", color: "#f1f5ff", padding: "72px", border: "2px solid #233968" }}>
      <div style={{ display: "flex", color: "#8eb2ff", fontSize: 24, letterSpacing: 4, marginBottom: 38 }}>NOVRA AI / VUSAL NOVRUZOV</div>
      <div style={{ display: "flex", maxWidth: 1000, fontSize: 78, lineHeight: 1.05, fontWeight: 700 }}>Building AI systems that solve real business problems.</div>
      <div style={{ display: "flex", color: "#a7b5cf", fontSize: 26, marginTop: 44 }}>AI agents · RAG · Automation · Full-stack engineering</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
