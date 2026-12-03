import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card in the site's paper-and-ink style. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#faf8f3",
          color: "#1d1c1a",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 88, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#5f5c55", fontStyle: "italic", marginTop: 12 }}>
          {`${profile.headline} — ${profile.tagline}`}
        </div>
        <div style={{ display: "flex", width: 120, height: 4, background: "#b23f15", marginTop: 48 }} />
        <div style={{ fontSize: 28, color: "#5f5c55", marginTop: 32, fontFamily: "sans-serif" }}>
          BIT Mesra · Ranchi, India
        </div>
      </div>
    ),
    size,
  );
}
