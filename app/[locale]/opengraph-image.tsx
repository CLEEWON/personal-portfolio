import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Charlee Kimlie - Fullstack Web Developer, Cianjur";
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
          background: "linear-gradient(135deg, #1a1030 0%, #4c1d95 55%, #312e81 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Kolom kiri: teks */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 64,
            width: 780,
          }}
        >
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>
            Charlee Kimlie
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#d8b4fe", marginTop: 12 }}>
            Fullstack Web Developer
          </div>
          <div style={{ fontSize: 28, color: "#e5e7eb", marginTop: 10 }}>
            Cianjur, Indonesia
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 36,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <span style={{ border: "2px solid rgba(255,255,255,0.6)", borderRadius: 22, padding: "8px 16px" }}>
              Laravel
            </span>
            <span style={{ border: "2px solid rgba(255,255,255,0.6)", borderRadius: 22, padding: "8px 16px" }}>
              Next.js
            </span>
            <span style={{ border: "2px solid rgba(255,255,255,0.6)", borderRadius: 22, padding: "8px 16px" }}>
              React
            </span>
            <span style={{ border: "2px solid rgba(255,255,255,0.6)", borderRadius: 22, padding: "8px 16px" }}>
              MySQL
            </span>
          </div>
          <div style={{ fontSize: 24, color: "#cbd5e1", marginTop: 32 }}>
            charleesportfolio.vercel.app
          </div>
        </div>

        {/* Kolom kanan: foto */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://charleesportfolio.vercel.app/images/hero1.jpeg"
          alt="Charlee Kimlie"
          width={420}
          height={630}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size }
  );
}
