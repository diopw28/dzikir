"use client";

// Notifikasi browser untuk pengingat zikir.
// BATASAN (versi 1.0): pengingat hanya muncul selama aplikasi/tab DZIKIR masih terbuka
// (boleh di latar belakang). Notifikasi saat aplikasi benar-benar ditutup memerlukan
// Web Push + server, yang direncanakan untuk versi 3.0.

export type PermissionState = NotificationPermission | "unsupported";

export function notificationPermission(): PermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<PermissionState> {
  if (!("Notification" in window)) return "unsupported";
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export async function showNotification(title: string, body: string): Promise<boolean> {
  if (notificationPermission() !== "granted") return false;
  const options: NotificationOptions = {
    body,
    icon: "/icons/icon-192.png",
    badge: "/icons/icon-192.png",
    tag: "dzikir-" + title,
    lang: "id",
  };
  try {
    // Di Android Chrome, `new Notification()` tidak diizinkan; harus lewat service worker.
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

/** Selisih menit antara dua jam "HH:MM" (now - target). */
export function minutesSince(now: string, target: string): number {
  const [nh, nm] = now.split(":").map(Number);
  const [th, tm] = target.split(":").map(Number);
  return nh * 60 + nm - (th * 60 + tm);
}
