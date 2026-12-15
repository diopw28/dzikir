"use client";

import { useEffect } from "react";
import { dateKey, timeHHMM } from "@/lib/date";
import { minutesSince, notificationPermission, showNotification } from "@/lib/notifications";
import { updateData, useAppData, useStorageError } from "@/lib/storage";

/** Toleransi keterlambatan: jika aplikasi dibuka ≤ 15 menit setelah jadwal, pengingat tetap dikirim. */
const LATE_WINDOW_MIN = 15;

/**
 * Komponen tanpa tampilan (kecuali peringatan penyimpanan) yang:
 * 1. Menerapkan pengaturan tampilan (ukuran huruf Arab, latin, terjemahan)
 * 2. Mendaftarkan service worker (PWA) pada mode produksi
 * 3. Memeriksa jadwal pengingat setiap 20 detik selama aplikasi terbuka
 */
export function AppEffects() {
  const data = useAppData();
  const storageError = useStorageError();
  const { arabicSize, showLatin, showTranslation } = data.settings;

  // 1. Pengaturan tampilan
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.arabicSize = arabicSize;
    el.dataset.hideLatin = String(!showLatin);
    el.dataset.hideTranslation = String(!showTranslation);
  }, [arabicSize, showLatin, showTranslation]);

  // 2. Service worker
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // Gagal mendaftar bukan masalah fatal: aplikasi tetap berjalan tanpa mode offline.
    });
  }, []);

  // 3. Pengingat
  const reminders = data.reminders;
  useEffect(() => {
    if (!reminders.enabled) return;

    const check = () => {
      if (notificationPermission() !== "granted") return;
      const today = dateKey();
      const now = timeHHMM();
      for (const r of reminders.items) {
        if (!r.enabled || reminders.lastFired[r.id] === today) continue;
        const diff = minutesSince(now, r.time);
        if (diff >= 0 && diff <= LATE_WINDOW_MIN) {
          updateData((d) => {
            d.reminders.lastFired[r.id] = today;
          });
          void showNotification(`DZIKIR · ${r.label}`, r.message);
        }
      }
    };

    check();
    const id = window.setInterval(check, 20_000);
    return () => window.clearInterval(id);
  }, [reminders]);

  if (!storageError) return null;
  return (
    <div role="alert" className="border-b border-gold/40 bg-[#fbf3df] px-4 py-2 text-center text-sm text-gold-dark">
      {storageError}
    </div>
  );
}
