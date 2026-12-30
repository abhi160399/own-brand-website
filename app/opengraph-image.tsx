import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, hero } from "@/lib/content";

export const alt = `${brand.name}: websites, social media and digital marketing in ${brand.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // next/og can't decode WebP, so this uses a PNG copy of public/itbizone-logo-white.webp (560 × 98).
  const logo = await readFile(join(process.cwd(), "assets/itbizone-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#111114",
        color: "#fff",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -160,
          top: -200,
          width: 720,
          height: 720,
          borderRadius: 9999,
          // Explicit stops: next/og draws "closest-side" gradients as a ring with a dark centre.
          background: "radial-gradient(circle, rgba(251,75,0,.55) 0%, rgba(255,138,76,.18) 45%, rgba(17,17,20,0) 70%)",
        }}
      />
      <div style={{ display: "flex" }}>
        <img src={logoSrc} width={280} height={49} alt="" />
      </div>
      {/* Each line is its own flex row: next/og lays out nested inline spans side by side, not inline. */}
      <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.1, letterSpacing: -2.5 }}>
        <span>{hero.titleDark}</span>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ color: "#FF6A26" }}>{hero.titleAccent}</span>
          <span style={{ color: "#8a8a96" }}>{hero.titleMuted}</span>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9b9ba6", letterSpacing: 2 }}>
        <span>WEBSITES · SOCIAL MEDIA · MARKETING</span>
        <span>{brand.city.toUpperCase()}, INDIA</span>
      </div>
    </div>,
    size,
  );
}
