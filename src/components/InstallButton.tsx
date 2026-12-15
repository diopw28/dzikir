"use client";

import { useEffect, useState } from "react";
import { btnPrimary } from "./ui";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/** Tombol "Pasang aplikasi" (PWA). Muncul hanya jika browser mendukung pemasangan. */
export function InstallButton() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  // Komponen ini hanya dirender di browser (di dalam SettingsPanel setelah hidrasi).
  const [installed, setInstalled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(display-mode: standalone)").matches,
  );
  const [isIOS] = useState(() => typeof navigator !== "undefined" && /iPad|iPhone|iPod/.test(navigator.userAgent));

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return <p className="text-sm text-primary">DZIKIR sudah terpasang di perangkat ini.</p>;

  if (promptEvent) {
    return (
      <button
        type="button"
        className={btnPrimary}
        onClick={async () => {
          await promptEvent.prompt();
          const { outcome } = await promptEvent.userChoice;
          if (outcome === "accepted") setInstalled(true);
          setPromptEvent(null);
        }}
      >
        Pasang aplikasi DZIKIR
      </button>
    );
  }

  return (
    <p className="text-sm text-muted">
      {isIOS
        ? "Di iPhone/iPad: buka di Safari, ketuk tombol Bagikan, lalu pilih “Tambah ke Layar Utama”."
        : "Di Chrome/Edge: buka menu browser lalu pilih “Pasang aplikasi” atau “Tambahkan ke layar utama”. Tombol pasang otomatis muncul di sini jika browser mendukung."}
    </p>
  );
}
