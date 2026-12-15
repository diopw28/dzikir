"use client";

import { useSyncExternalStore } from "react";
import { dateKey, timeHHMM } from "./date";

// Memberi tanggal & jam WIB terkini dan memperbarui komponen setiap 30 detik,
// sehingga pergantian hari (00.00 WIB) langsung terlihat walau aplikasi tetap terbuka.

let snapshot = "";
function read() {
  const next = `${dateKey()}|${timeHHMM()}`;
  if (next !== snapshot) snapshot = next;
  return snapshot;
}

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 30_000);
  const onVisible = () => document.visibilityState === "visible" && cb();
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

/** Mengembalikan { today: "YYYY-MM-DD", time: "HH:MM" }. Di server bernilai kosong. */
export function useNow(): { today: string; time: string } {
  const s = useSyncExternalStore(subscribe, read, () => "|");
  const [today, time] = s.split("|");
  return { today, time };
}
