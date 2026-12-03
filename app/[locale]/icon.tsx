import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Charlee Kimlie - CLEEWON";
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Ikon "C." — huruf C putih dengan titik pink di atas latar gelap,
// meniru logo "CLEEWON." di navbar dan warna brand situs.
// Dibuat lewat kode (seperti opengraph-image.tsx) supaya tidak
// perlu upload file biner, dan Next.js otomatis memakainya
// sebagai favicon di /icon.png (512x512, kelipatan 48px
// sesuai syarat favicon Google untuk hasil pencarian).
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1e293b",
          borderRadius: 112,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            fontSize: 300,
            fontWeight: 800,
            lineHeight: 1,
            color: "#ffffff",
          }}
        >
          <span>C</span>
          <span
            style={{
              width: 36,
              height: 36,
              background: "#ec4899",
              borderRadius: 8,
              marginLeft: 16,
              marginBottom: 48,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
