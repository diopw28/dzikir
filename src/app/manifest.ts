import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DZIKIR — Ingat Allah, Setiap Waktu",
    short_name: "DZIKIR",
    description: "Pengingat zikir harian yang sederhana, nyaman, dan gratis.",
    lang: "id-ID",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF9F4",
    theme_color: "#176B4D",
    categories: ["lifestyle", "education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Tasbih Digital", url: "/tasbih" },
      { name: "Zikir Pagi", url: "/dzikir/pagi" },
      { name: "Zikir Petang", url: "/dzikir/petang" },
    ],
  };
}
