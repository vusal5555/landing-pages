import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "#080c17", color: "#f1f5ff", padding: "72px", border: "2px solid #233968" }}>
      <div style={{ display: "flex", color: "#8eb2ff", fontSize: 24, letterSpacing: 4, marginBottom: 38 }}>NOVRA AI</div>
      <div style={{ display: "flex", maxWidth: 1000, fontSize: 78, lineHeight: 1.05, fontWeight: 700 }}>Applied AI Engineering &amp; Consulting</div>
      <div style={{ display: "flex", color: "#a7b5cf", fontSize: 26, marginTop: 44 }}>Custom AI implementations · Fractional engineering partnerships</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
