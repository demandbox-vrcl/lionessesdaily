import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Lionesses Daily — Independent supplement reviews for women";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0C0A08",
          position: "relative",
        }}
      >
        {/* Gold accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #C9943A 0%, #8A6520 100%)",
          }}
        />

        <div
          style={{
            fontFamily: "serif",
            fontSize: "72px",
            fontWeight: 700,
            letterSpacing: "0.05em",
            color: "#C9943A",
            display: "flex",
          }}
        >
          LIONESSES
        </div>
        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: "18px",
            fontWeight: 600,
            letterSpacing: "0.35em",
            color: "#7A7065",
            marginTop: "4px",
            display: "flex",
          }}
        >
          DAILY
        </div>

        <div
          style={{
            width: "60px",
            height: "1px",
            backgroundColor: "#2A2420",
            marginTop: "40px",
            marginBottom: "40px",
          }}
        />

        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: "24px",
            color: "#C4B99A",
            display: "flex",
          }}
        >
          Independent supplement reviews for women who give a damn.
        </div>
      </div>
    ),
    { ...size },
  );
}
