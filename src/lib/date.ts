// Semua perhitungan tanggal memakai zona waktu Asia/Jakarta (WIB),
// sehingga "hari ini" berganti tepat pukul 00.00 WIB di perangkat mana pun.

export const TIMEZONE = "Asia/Jakarta";

const keyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const hourFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIMEZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Kunci tanggal berformat YYYY-MM-DD menurut WIB. */
export function dateKey(date: Date = new Date()): string {
  return keyFormatter.format(date);
}

/** Jam & menit saat ini menurut WIB, contoh "05:30". */
export function timeHHMM(date: Date = new Date()): string {
  return hourFormatter.format(date);
}

export function hourInJakarta(date: Date = new Date()): number {
  return Number(timeHHMM(date).slice(0, 2));
}

/** Menggeser kunci tanggal sebanyak n hari (boleh negatif). */
export function shiftKey(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  return utc.toISOString().slice(0, 10);
}

/** Daftar kunci tanggal n hari terakhir, dari yang paling lama sampai hari ini. */
export function lastNDays(n: number, today: string = dateKey()): string[] {
  return Array.from({ length: n }, (_, i) => shiftKey(today, i - (n - 1)));
}

function keyToUTCDate(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
}

export function formatLongDate(key: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(keyToUTCDate(key));
}

export function formatShortDay(key: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    timeZone: "UTC",
  }).format(keyToUTCDate(key));
}

export function formatDayMonth(key: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(keyToUTCDate(key));
}

export function formatMonthYear(key: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(keyToUTCDate(key));
}

/** Nomor hari dalam tahun (1–366), dipakai untuk merotasi konten harian. */
export function dayOfYear(key: string = dateKey()): number {
  const [y] = key.split("-").map(Number);
  const start = Date.UTC(y, 0, 1);
  return Math.floor((keyToUTCDate(key).getTime() - start) / 86_400_000) + 1;
}

export type DayPart = "subuh" | "pagi" | "siang" | "sore" | "malam";

export function dayPart(hour: number = hourInJakarta()): DayPart {
  if (hour >= 3 && hour < 6) return "subuh";
  if (hour >= 6 && hour < 11) return "pagi";
  if (hour >= 11 && hour < 15) return "siang";
  if (hour >= 15 && hour < 18) return "sore";
  return "malam";
}
