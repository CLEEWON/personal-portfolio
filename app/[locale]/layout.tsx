import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import ClientEffects from "@/components/effects/ClientEffects";
import { Locale } from "@/lib/dictionary";
import MusicPlayer from "@/components/MusicPlayer";
import JsonLd from "@/components/JsonLd";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://charleesportfolio.vercel.app"
  ),
  title: {
    default:
      "Charlee Kimlie - Fullstack Web Developer di Cianjur | Portfolio Laravel & Next.js",
    template: "%s | Charlee Kimlie - Web Developer",
  },
  description:
    "Portfolio Charlee Kimlie, Fullstack Web Developer di Cianjur, Indonesia. Membangun aplikasi web dengan Laravel 11, Next.js, React dan MySQL - sistem payroll & HRIS, website desa, dan POS.",
  authors: [{ name: "Charlee Kimlie" }],
  creator: "Charlee Kimlie",
  openGraph: {
    title: "Charlee Kimlie - Fullstack Web Developer",
    description:
      "Aplikasi web fungsional dan user-centric: Laravel 11, Next.js, React, MySQL.",
    url: "/",
    siteName: "Charlee Kimlie - Portfolio",
    // Gambar OG tidak lagi di-hardcode ke hero1.jpeg di sini:
    // Next.js memakai app/[locale]/opengraph-image.tsx (1200x630,
    // nama + role + foto) secara otomatis untuk halaman yang
    // tidak punya OG image sendiri (homepage, listing, dll).
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charlee Kimlie - Fullstack Web Developer",
    description:
      "Portfolio dan proyek fullstack: Laravel 11, Next.js, React, MySQL.",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  // 1. PERUBAHAN DISINI: 'Locale' diganti jadi 'string' agar Next.js tidak marah
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body
        className={`${plusJakartaSans.className} bg-brand-bg text-brand-text antialiased selection:bg-brand-pink selection:text-white `}
      >
        <JsonLd />
        <Preloader />
        <ClientEffects />
        <MusicPlayer />


        {/* 2. PERUBAHAN DISINI: Tambahkan 'as Locale' agar komponen Navbar tetap aman */}
        <Navbar locale={locale as Locale} />

        <main className="pt-14 min-h-screen px-6 md:px-12 max-w-6xl mx-auto w-full overflow-x-hidden">
          {children}
        </main>
        <GoogleAnalytics gaId="G-6QE3L695P3" />
        <Analytics />
      </body>
    </html>
  );
}
