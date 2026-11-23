import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";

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
          background: "linear-gradient(180deg, #0a0c12 0%, #141826 55%, #3a2a1a 100%)",
          color: "#f3f1ec",
          padding: "64px 80px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 5, color: "#8f939f" }}>
          <span>AN INTERACTIVE DOCUMENTARY</span>
          <span>HO CHI MINH CITY</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -7, lineHeight: 0.86 }}>BEYOND</div>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -7, lineHeight: 0.92, color: "#f0b464" }}>THE CODE</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26 }}>
          <span>{profile.name}</span>
          <span style={{ color: "#c9cbd2" }}>
            {profile.role} · {profile.disciplines.join(" · ")} · {profile.years} years
          </span>
        </div>
      </div>
    ),
    size,
  );
}
