import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Dan Tran — Building Financial Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#07111F",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            color: "#14B8A6",
            marginBottom: 24,
          }}
        >
          FINANCE × TECHNOLOGY × AI
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Building Financial
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Intelligence
        </div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 32, color: "#cbd5e1" }}>
          Dan Tran — Bridge System Engineer / Technical Coordinator
        </div>
      </div>
    ),
    { ...size }
  );
}
