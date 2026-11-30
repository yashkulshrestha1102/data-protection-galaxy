// lib/og.tsx
// Shared design for per-page social / AI preview images (1200x630),
// used by the opengraph-image.tsx files. Same look as the site-wide cover
// (public/images/og-cover.jpg): home page photo, dark overlay, logo, big title.
import { ImageResponse } from "next/og";
import { OG_BG_JPEG, OG_LOGO_PNG } from "./og-assets";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export function renderOgImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const shortTitle = title.length > 100 ? `${title.slice(0, title.lastIndexOf(" ", 97))}…` : title;
  const titleSize = shortTitle.length > 70 ? 52 : shortTitle.length > 45 ? 60 : 68;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#ffffff", fontFamily: "sans-serif" }}>
        {/* background photo + overlay */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={OG_BG_JPEG} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "linear-gradient(100deg, rgba(3,16,13,0.92) 0%, rgba(3,16,13,0.78) 60%, rgba(3,16,13,0.55) 100%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 72px",
          }}
        >
          {/* brand row */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={OG_LOGO_PNG} width={64} height={64} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 5 }}>LEGAL GALAXY</div>
              <div style={{ display: "flex", fontSize: 15, letterSpacing: 3, color: "#7fe3b8", textTransform: "uppercase" }}>
                Privacy &amp; AI Governance
              </div>
            </div>
          </div>

          {/* eyebrow + title */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex" }}>
              <div
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  fontSize: 22,
                  color: "#b0f0d2",
                  background: "rgba(70,208,155,0.16)",
                  border: "1px solid rgba(70,208,155,0.45)",
                }}
              >
                {eyebrow}
              </div>
            </div>
            <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, lineHeight: 1.12, maxWidth: 1000 }}>
              {shortTitle}
            </div>
          </div>

          {/* footer */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#c9d6d2" }}>
            <div style={{ display: "flex" }}>{footer ?? "Free guides, tools and courses"}</div>
            <div style={{ display: "flex", fontWeight: 700, color: "#ffffff" }}>dpdpa.businezexcellence.com</div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
