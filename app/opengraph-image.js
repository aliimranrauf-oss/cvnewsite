import { ImageResponse } from "next/og";
import { site } from "../lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f8f5", padding: 72, color: "#10201a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#0b4d3a", color: "#f7f8f5", fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{site.name[0]}</div>
          <div style={{ fontSize: 40 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>Your CV is the first interview.</div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#0b4d3a" }}>Professional CVs, cover letters and LinkedIn for UK job seekers</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 220, background: "#b8893b", borderRadius: 5 }} />
      </div>
    ),
    size
  );
}
