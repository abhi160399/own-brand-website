import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same mark as app/icon.svg: black tile, white "i" stem, orange dot. iOS rounds the corners itself. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#111114",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <div style={{ width: 30, height: 30, borderRadius: 15, background: "#FB4B00" }} />
      <div style={{ width: 28, height: 72, borderRadius: 6, background: "#ffffff" }} />
    </div>,
    size,
  );
}
