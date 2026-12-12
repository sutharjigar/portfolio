import { ImageResponse } from "next/og";
import { NAME, ROLE, HERO_TAGS } from "./data";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared renderer for the Open Graph + Twitter preview image (built statically). */
export function renderOg() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#16181c",
          backgroundImage: "radial-gradient(circle at 15% 0%, rgba(78,205,196,0.22), transparent 55%)",
          color: "#f4f2ec",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#f4f2ec",
              color: "#16181c",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            JS
          </div>
          <div style={{ fontSize: 26, color: "#9aa0a6" }}>portfolio-jigar.netlify.app</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{NAME}</div>
          <div style={{ fontSize: 56, fontWeight: 600, color: "#4ecdc4", marginTop: 8 }}>{ROLE}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {HERO_TAGS.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.16)",
                fontSize: 26,
                color: "#d7d9dc",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
