"use client";

// Penyimpanan data DZIKIR di LocalStorage browser.
// - Semua data disimpan dalam SATU kunci agar mudah diekspor/diimpor.
// - Setiap perubahan langsung disimpan, sehingga data tidak hilang saat halaman dimuat ulang.
// - Jika LocalStorage tidak tersedia (mode privat, penyimpanan penuh), aplikasi tetap
//   berjalan dengan data di memori dan menampilkan peringatan.

import { useSyncExternalStore } from "react";
import { dateKey } from "./date";
import { DEFAULT_TASBIH_ID, TASBIH_OPTIONS } from "@/data/tasbih";

export const STORAGE_KEY = "dzikir:v1";
export const LIBRARY_COUNT_ID = "bacaan-pustaka";

export type Reminder = {
  id: string;
  label: string;
  time: string; // "HH:MM" WIB
  enabled: boolean;
  message: string;
};

export type ArabicSize = "sm" | "md" | "lg" | "xl";

export type AppData = {
  version: 1;
  /** counts[YYYY-MM-DD][idZikir] = jumlah */
  counts: Record<string, Record<string, number>>;
  tasbih: {
    selectedId: string;
    target: number;
    /** Hitungan sesi per zikir (bisa di-reset tanpa menghapus total harian). */
    sessions: Record<string, number>;
    date: string; // tanggal sesi; sesi otomatis mulai dari 0 di hari baru
  };
  dailyTarget: number;
  reminders: {
    enabled: boolean;
    items: Reminder[];
    lastFired: Record<string, string>; // idPengingat -> tanggal terakhir dikirim
  };
  settings: {
    vibration: boolean;
    arabicSize: ArabicSize;
    showLatin: boolean;
    showTranslation: boolean;
  };
  belajar: {
    /** Nilai kuis terbaik (0–100) per pelajaran. */
    nilai: Record<string, number>;
    /** Jadwal ulang per butir: k = nomor kotak, jatuh = tanggal ulang berikutnya. */
    kotak: Record<string, { k: number; jatuh: string }>;
    /** Lama baca (detik) per surah, lima percobaan terakhir. */
    lancar: Record<string, number[]>;
  };
};

export const DEFAULT_REMINDERS: Reminder[] = [
  {
    id: "pagi",
    label: "Zikir Pagi",
    time: "05:30",
    enabled: true,
    message: "Selamat pagi. Yuk, awali hari dengan zikir pagi.",
  },
  {
    id: "siang",
    label: "Zikir Siang",
    time: "12:30",
    enabled: false,
    message: "Sejenak di tengah kesibukan, mari ingat Allah.",
  },
  {
    id: "petang",
    label: "Zikir Petang",
    time: "16:30",
    enabled: true,
    message: "Sore telah tiba. Saatnya membaca zikir petang.",
  },
  {
    id: "malam",
    label: "Zikir Malam",
    time: "21:00",
    enabled: false,
    message: "Sebelum beristirahat, tutup hari dengan istighfar.",
  },
];

export function createDefaultData(): AppData {
  return {
    version: 1,
    counts: {},
    tasbih: { selectedId: DEFAULT_TASBIH_ID, target: 33, sessions: {}, date: "" },
    dailyTarget: 100,
    reminders: {
      enabled: false,
      items: DEFAULT_REMINDERS.map((r) => ({ ...r })),
      lastFired: {},
    },
    settings: {
      vibration: true,
      arabicSize: "md",
      showLatin: true,
      showTranslation: true,
    },
    belajar: { nilai: {}, kotak: {}, lancar: {} },
  };
}

// ---------- Validasi ringan agar data rusak tidak membuat aplikasi error ----------

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function clampInt(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === "number" ? Math.floor(v) : NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Menggabungkan data tersimpan dengan nilai bawaan dan membuang nilai yang tidak valid. */
export function normalizeData(raw: unknown): AppData {
  const base = createDefaultData();
  if (!isObject(raw)) return base;

  const counts: AppData["counts"] = {};
  if (isObject(raw.counts)) {
    for (const [day, perDhikr] of Object.entries(raw.counts)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !isObject(perDhikr)) continue;
      const clean: Record<string, number> = {};
      for (const [id, n] of Object.entries(perDhikr)) {
        const v = clampInt(n, 0, 10_000_000, 0);
        if (v > 0) clean[id] = v;
      }
      counts[day] = clean;
    }
  }

  const t = isObject(raw.tasbih) ? raw.tasbih : {};
  const selectedId =
    typeof t.selectedId === "string" && TASBIH_OPTIONS.some((o) => o.id === t.selectedId)
      ? t.selectedId
      : base.tasbih.selectedId;

  const r = isObject(raw.reminders) ? raw.reminders : {};
  const items: Reminder[] = Array.isArray(r.items)
    ? r.items
        .filter(isObject)
        .filter((i) => typeof i.id === "string" && typeof i.time === "string" && TIME_RE.test(i.time))
        .map((i) => ({
          id: String(i.id),
          label: typeof i.label === "string" && i.label.trim() ? i.label.slice(0, 40) : "Pengingat",
          time: String(i.time),
          enabled: i.enabled !== false,
          message:
            typeof i.message === "string" && i.message.trim()
              ? i.message.slice(0, 140)
              : "Saatnya berzikir. Ingat Allah, setiap waktu.",
        }))
    : base.reminders.items;
  const lastFired: Record<string, string> = {};
  if (isObject(r.lastFired)) {
    for (const [k, v] of Object.entries(r.lastFired)) if (typeof v === "string") lastFired[k] = v;
  }

  const s = isObject(raw.settings) ? raw.settings : {};
  const sizes: ArabicSize[] = ["sm", "md", "lg", "xl"];

  return {
    version: 1,
    counts,
    tasbih: {
      selectedId,
      target: clampInt(t.target, 1, 100_000, base.tasbih.target),
      sessions: cleanSessions(t.sessions),
      date: typeof t.date === "string" ? t.date : "",
    },
    dailyTarget: clampInt(raw.dailyTarget, 1, 100_000, base.dailyTarget),
    reminders: { enabled: r.enabled === true, items, lastFired },
    settings: {
      vibration: s.vibration !== false,
      arabicSize: sizes.includes(s.arabicSize as ArabicSize)
        ? (s.arabicSize as ArabicSize)
        : base.settings.arabicSize,
      showLatin: s.showLatin !== false,
      showTranslation: s.showTranslation !== false,
    },
    belajar: cleanBelajar(raw.belajar),
  };
}

function cleanBelajar(v: unknown): AppData["belajar"] {
  const out: AppData["belajar"] = { nilai: {}, kotak: {}, lancar: {} };
  if (!isObject(v)) return out;
  if (isObject(v.nilai)) for (const [id, n] of Object.entries(v.nilai)) out.nilai[id] = clampInt(n, 0, 100, 0);
  if (isObject(v.kotak)) {
    for (const [id, b] of Object.entries(v.kotak)) {
      if (!isObject(b) || typeof b.jatuh !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(b.jatuh)) continue;
      out.kotak[id] = { k: clampInt(b.k, 0, 5, 0), jatuh: b.jatuh };
    }
  }
  if (isObject(v.lancar)) {
    for (const [id, xs] of Object.entries(v.lancar)) {
      if (Array.isArray(xs)) out.lancar[id] = xs.map((x) => clampInt(x, 0, 86_400, 0)).filter((x) => x > 0).slice(-5);
    }
  }
  return out;
}

function cleanSessions(v: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!isObject(v)) return out;
  for (const [id, n] of Object.entries(v)) {
    const c = clampInt(n, 0, 10_000_000, 0);
    if (c > 0) out[id] = c;
  }
  return out;
}

// ---------- Store (dipakai bersama oleh semua halaman) ----------

let cache: AppData | null = null;
let storageError: string | null = null;
const listeners = new Set<() => void>();
const SERVER_SNAPSHOT = createDefaultData();

function readFromStorage(): AppData {
  try {
    const text = window.localStorage.getItem(STORAGE_KEY);
    storageError = null;
    return text ? normalizeData(JSON.parse(text)) : createDefaultData();
  } catch {
    storageError =
      "Data tersimpan tidak bisa dibaca. Aplikasi memakai data sementara; perubahan mungkin tidak tersimpan.";
    return createDefaultData();
  }
}

function emit() {
  for (const l of listeners) l();
}

function getData(): AppData {
  if (!cache) cache = readFromStorage();
  return cache;
}

function persist(next: AppData) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    storageError = null;
  } catch {
    storageError =
      "Gagal menyimpan ke perangkat (penyimpanan penuh atau mode privat). Data hanya bertahan sampai halaman ditutup.";
  }
  emit();
}

/** Mengubah data secara aman. Fungsi `fn` menerima salinan data dan mengembalikan data baru. */
export function updateData(fn: (draft: AppData) => AppData | void) {
  const draft = structuredClone(getData());
  const result = fn(draft) ?? draft;
  persist(result);
}

export function replaceAllData(raw: unknown) {
  persist(normalizeData(raw));
}

export function resetAllData() {
  persist(createDefaultData());
}

export function exportData(): string {
  return JSON.stringify(getData(), null, 2);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Sinkron jika data diubah dari tab lain.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = readFromStorage();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Hook React untuk membaca data. Komponen otomatis diperbarui saat data berubah. */
export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, getData, () => SERVER_SNAPSHOT);
}

/** true setelah komponen berjalan di browser (data LocalStorage sudah terbaca). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
function noopSubscribe() {
  return () => {};
}

export function useStorageError(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => storageError,
    () => null,
  );
}

// ---------- Aksi-aksi umum ----------

/** Menambah hitungan zikir hari ini (WIB). */
export function addCount(dhikrId: string, amount = 1) {
  const today = dateKey();
  updateData((d) => {
    const day = (d.counts[today] ??= {});
    day[dhikrId] = (day[dhikrId] ?? 0) + amount;
  });
}

export function totalForDay(data: AppData, key: string): number {
  const day = data.counts[key];
  if (!day) return 0;
  return Object.values(day).reduce((a, b) => a + b, 0);
}
