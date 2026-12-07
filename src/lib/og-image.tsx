import { ImageResponse } from "next/og";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT = `${SITE_NAME} — Full Stack Developer`;

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: 4,
                color: "#0f172a",
              }}
            >
              WAI YAN KO KO
            </span>
            <span style={{ fontSize: 16, color: "#64748b" }}>
              waiyankoko.com
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 26,
              fontWeight: 600,
              color: "#1d4ed8",
              letterSpacing: 2,
            }}
          >
            FULL STACK DEVELOPER
          </span>
          <span
            style={{
              fontSize: 76,
              fontWeight: 700,
              color: "#0f172a",
              marginTop: 12,
              lineHeight: 1.05,
            }}
          >
            {SITE_NAME}
          </span>
          <span
            style={{
              fontSize: 26,
              color: "#475569",
              marginTop: 20,
              maxWidth: 940,
              lineHeight: 1.35,
            }}
          >
            {SITE_DESCRIPTION}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            color: "#64748b",
          }}
        >
          <span>React</span>
          <span>Next.js</span>
          <span>NestJS</span>
          <span>Laravel</span>
          <span>Supabase</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
