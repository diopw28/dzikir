import type { Metadata, Viewport } from "next";
import { Amiri, Inter } from "next/font/google";
import { AppEffects } from "@/components/AppEffects";
import { BottomNav, TopBar } from "@/components/Navigation";
import { SupportedBy } from "@/components/SupportedBy";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DZIKIR — Ingat Allah, Setiap Waktu",
    template: "%s · DZIKIR",
  },
  description:
    "DZIKIR adalah aplikasi pengingat zikir harian yang sederhana dan gratis: tasbih digital, zikir pagi-petang, doa harian, belajar membaca Al-Qur'an, statistik, dan pengingat.",
  applicationName: "DZIKIR",
  keywords: ["zikir", "dzikir", "tasbih digital", "zikir pagi", "zikir petang", "doa harian", "belajar hijaiyah", "belajar membaca al-quran", "istighfar", "shalawat"],
  appleWebApp: { capable: true, title: "DZIKIR", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "DZIKIR",
    title: "DZIKIR — Ingat Allah, Setiap Waktu",
    description: "Pengingat zikir harian yang sederhana, nyaman, dan gratis.",
  },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#176B4D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${amiri.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
        >
          Lewati ke konten
        </a>
        <TopBar />
        <AppEffects />
        <main id="konten" className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-5 md:pb-12">
          {children}
        </main>
        <footer className="hidden border-t border-line py-6 text-center text-xs text-muted md:block">
          DZIKIR — gratis untuk semua, tanpa iklan. Data tersimpan hanya di perangkat Anda.
          <SupportedBy className="mt-1 text-xs" />
        </footer>
        <BottomNav />
      </body>
    </html>
  );
}
