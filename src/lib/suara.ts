"use client";

// Suara untuk halaman Belajar.
// - Kata & ayat: rekaman qari (butuh internet), diputar hanya saat tombol ditekan.
// - Suku kata: suara Arab bawaan perangkat, kalau tersedia.

import { useSyncExternalStore } from "react";

let audio: HTMLAudioElement | null = null;

const p3 = (n: number | string) => String(n).padStart(3, "0");
export const urlKata = (ref: string) => `https://audio.qurancdn.com/wbw/${ref.split(":").map(p3).join("_")}.mp3`;
/** Syaikh Mahmud Khalil Al-Husary, versi mu'allim (tempo mengajar). */
export const urlAyat = (surah: number, ayat: number) =>
  `https://everyayah.com/data/Husary_Muallim_128kbps/${p3(surah)}${p3(ayat)}.mp3`;

export function hentikan() {
  if (audio) {
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** Memutar satu rekaman. Selesai → true, gagal → false. */
export function putar(url: string): Promise<boolean> {
  hentikan();
  return new Promise((resolve) => {
    const a = (audio ??= new Audio());
    a.onended = () => resolve(true);
    a.onerror = () => resolve(false);
    a.src = url;
    a.play().catch(() => resolve(false));
  });
}

function suaraArab(): SpeechSynthesisVoice | undefined {
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("ar"));
}

export function ucapkan(teks: string): boolean {
  const v = suaraArab();
  if (!v) return false;
  hentikan();
  const u = new SpeechSynthesisUtterance(teks);
  u.voice = v;
  u.lang = v.lang;
  u.rate = 0.7;
  window.speechSynthesis.speak(u);
  return true;
}

function subscribe(cb: () => void) {
  if (!("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", cb);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", cb);
}

/** true bila perangkat punya suara Arab untuk suku kata. */
export function useAdaSuaraArab(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => "speechSynthesis" in window && !!suaraArab(),
    () => false,
  );
}
