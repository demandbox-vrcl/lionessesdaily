import { ImageResponse } from "next/og";
import { getCategoryBySlug, getAllSlugs } from "@/data/categories";

export const runtime = "edge";
export const alt = "Lionesses Daily";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const title = category?.title ?? "Supplement Reviews";
  const topProduct = category?.products[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0C0A08",
          padding: "80px",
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
            fontSize: "20px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "#C9943A",
            textTransform: "uppercase",
            marginBottom: "24px",
            display: "flex",
          }}
        >
          LIONESSES DAILY
        </div>

        <div
          style={{
            fontFamily: "serif",
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1,
            color: "#F2EAD8",
            marginBottom: "32px",
            display: "flex",
          }}
        >
          {title}
        </div>

        {topProduct && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginTop: "8px",
            }}
          >
            <div
              style={{
                fontFamily: "serif",
                fontSize: "48px",
                fontWeight: 700,
                color: "#C9943A",
                display: "flex",
              }}
            >
              {topProduct.score}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "14px",
                  letterSpacing: "0.15em",
                  color: "#7A7065",
                  textTransform: "uppercase",
                  display: "flex",
                }}
              >
                TOP PICK
              </div>
              <div
                style={{
                  fontFamily: "serif",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#F2EAD8",
                  display: "flex",
                }}
              >
                {topProduct.brand} {topProduct.name}
              </div>
            </div>
          </div>
        )}

        <div
          style={{
            position: "absolute",
            bottom: "80px",
            left: "80px",
            fontFamily: "sans-serif",
            fontSize: "16px",
            color: "#7A7065",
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
