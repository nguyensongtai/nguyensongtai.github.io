import { ImageResponse } from "next/og";
import { overview, profile } from "@/content/portfolio";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

/** Exported as /og.png so GitHub Pages serves it with an image content type. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d11",
          color: "#eceef2",
          padding: "60px 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 3, color: "#8b919d" }}>
          <span>{`${profile.role} · ${profile.disciplines.join(" · ")}`.toUpperCase()}</span>
          <span>HO CHI MINH CITY</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 20, fontSize: 32, color: "#b9bec9" }}>{overview.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {overview.tiles.map((tile) => (
            <div
              key={tile.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "20px 22px",
                border: "1px solid #252a34",
                borderRadius: 14,
                background: "#12151b",
              }}
            >
              <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>{tile.value}</span>
              <span style={{ marginTop: 8, fontSize: 18, color: "#8b919d" }}>{tile.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
