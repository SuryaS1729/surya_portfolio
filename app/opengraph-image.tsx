import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          background: "#fafafa",
          color: "#1a1a1a",
          fontFamily: "Avenir Next, Avenir, Segoe UI, sans-serif",
        }}
      >
        <div style={{ fontSize: 70, fontWeight: 300, letterSpacing: -1.4 }}>Surya</div>
        <div style={{ marginTop: 14, fontSize: 30, color: "#6b6b6b" }}>
          Building useful products with careful design and engineering.
        </div>
        <div style={{ marginTop: 28, height: 3, width: 80, background: "#bc002d" }} />
      </div>
    ),
    { ...size }
  );
}
