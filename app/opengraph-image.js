import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "../lib/site";

export const alt = `${site.name} | CV, cover letter and LinkedIn writing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo-small.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#f7f8f5", padding: 72, color: "#10201a", gap: 64 }}>
        <img src={src} width={340} height={340} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 40, color: "#0b4d3a" }}>{site.domain}</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, marginTop: 16 }}>Your CV is the first interview.</div>
          <div style={{ fontSize: 32, marginTop: 24, color: "#10201a", opacity: 0.75 }}>ATS CVs, cover letters, LinkedIn and AI portfolio websites</div>
          <div style={{ display: "flex", height: 10, width: 220, background: "#b8893b", borderRadius: 5, marginTop: 36 }} />
        </div>
      </div>
    ),
    size
  );
}
