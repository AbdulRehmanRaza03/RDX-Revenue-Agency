import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared Open Graph / social card renderer (1200×630).
 * Carbon ground, RDX wordmark, page title, and the brand slash.
 */
export const ogSize = { width: 1200, height: 630 };

const assets = join(process.cwd(), "assets/og");

export async function renderOgImage({
  title,
  label,
}: {
  title: string;
  label?: string;
}) {
  const [bold, medium, logo] = await Promise.all([
    readFile(join(assets, "archivo-800.woff")),
    readFile(join(assets, "archivo-500.woff")),
    readFile(join(assets, "logo-mark-white.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const fontSize = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080b11",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Archivo",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <polygon points="1095,0 1165,0 925,630 855,630" fill="#0b5fff" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={176} height={40} alt="" />
          <div
            style={{
              display: "flex",
              color: "rgba(255,255,255,0.7)",
              fontSize: 24,
              fontWeight: 500,
              borderLeft: "2px solid rgba(255,255,255,0.25)",
              paddingLeft: 20,
            }}
          >
            Revenue Agency
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 860 }}>
          {label ? (
            <div style={{ display: "flex", color: "rgba(255,255,255,0.6)", fontSize: 28, fontWeight: 500 }}>
              {label}
            </div>
          ) : null}
          <div
            style={{
              display: "flex",
              color: "white",
              fontSize,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: bold, style: "normal", weight: 800 },
        { name: "Archivo", data: medium, style: "normal", weight: 500 },
      ],
    }
  );
}
