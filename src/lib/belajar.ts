// Logika latihan: menyusun soal dan menjadwalkan pengulangan (sistem kotak).
import { PELAJARAN, SEMUA_BUTIR, SEMUA_PELAJARAN, butirPelajaran, isWaqaf, keluargaButir, type Butir, type Pelajaran } from "@/data/belajar";
import { dateKey, shiftKey } from "./date";
import { updateData, type AppData } from "./storage";

/** Jarak pengulangan (hari) untuk kotak 0–5. */
export const JARAK_HARI = [0, 1, 3, 7, 14, 30];
export const NILAI_LULUS = 80;
export const MAKS_ULANG = 15;

export type Soal = { butir: Butir; arah: "baca" | "cari"; pilihan: Butir[] };

export function acak<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function jarakEdit(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/** Pengecoh dipilih yang paling mirip, supaya mata terlatih membedakan titik dan harakat. */
function buatSoal(butir: Butir, kolam: Butir[], arah: Soal["arah"]): Soal {
  const jenis = butir.id[0];
  const kel = keluargaButir(butir);
  const calon = acak(kolam.filter((b) => b.id[0] === jenis && isWaqaf(b) === isWaqaf(butir)))
    .map((b) => ({ b, skor: jarakEdit(b.ar, butir.ar) - (kel && keluargaButir(b) === kel ? 2 : 0) }))
    .sort((x, y) => x.skor - y.skor);
  const pilihan = [butir];
  for (const { b } of calon) {
    if (pilihan.length === 4) break;
    if (pilihan.every((p) => p.latin !== b.latin && p.ar !== b.ar)) pilihan.push(b);
  }
  return { butir, arah, pilihan: acak(pilihan) };
}

function susun(butir: Butir[], kolam: Butir[]): Soal[] {
  return acak(butir).map((b, i) => buatSoal(b, kolam, i % 3 === 2 ? "cari" : "baca"));
}

/** Soal satu pelajaran: butir baru + campuran dari pelajaran sebelumnya. */
export function soalPelajaran(p: Pelajaran): Soal[] {
  const idx = SEMUA_PELAJARAN.indexOf(p);
  const lama = SEMUA_PELAJARAN.slice(0, idx).flatMap(butirPelajaran);
  const baru = butirPelajaran(p);
  const idBaru = new Set(baru.map((b) => b.id));
  const campur = acak([...new Map(lama.filter((b) => !idBaru.has(b.id)).map((b) => [b.id, b])).values()]).slice(0, 3);
  const suku = acak(p.suku).slice(0, 6);
  const kata = acak(p.kata).slice(0, p.suku.length ? 6 : 10);
  // Di pelajaran awal kolam huruf masih sedikit, jadi pengecoh boleh memakai huruf berikutnya.
  const kolam = [...lama, ...baru, ...PELAJARAN[0].suku, ...PELAJARAN[1].suku, ...PELAJARAN[1].kata, ...PELAJARAN[8].suku];
  return susun([...suku, ...kata, ...campur], kolam);
}

export function idJatuhTempo(data: AppData, today: string): string[] {
  return Object.entries(data.belajar.kotak)
    .filter(([id, v]) => v.jatuh <= today && SEMUA_BUTIR.has(id))
    .sort((a, b) => a[1].k - b[1].k)
    .map(([id]) => id);
}

export function soalUlang(ids: string[]): Soal[] {
  const kolam = [...SEMUA_BUTIR.values()];
  return susun(ids.slice(0, MAKS_ULANG).map((id) => SEMUA_BUTIR.get(id)!), kolam);
}

/** Jawaban benar menaikkan kotak (jarak makin jauh), salah kembali ke besok. */
export function catatJawaban(id: string, benar: boolean) {
  const today = dateKey();
  updateData((d) => {
    const lama = d.belajar.kotak[id];
    // Benar sebelum jatuh tempo tidak menaikkan kotak, agar jaraknya tetap nyata.
    if (benar && lama && lama.jatuh > today) return;
    const k = benar ? Math.min((lama?.k ?? 0) + 1, JARAK_HARI.length - 1) : 1;
    d.belajar.kotak[id] = { k, jatuh: shiftKey(today, JARAK_HARI[k]) };
  });
}

export function simpanNilai(slug: string, nilai: number) {
  updateData((d) => {
    d.belajar.nilai[slug] = Math.max(nilai, d.belajar.nilai[slug] ?? 0);
  });
}

export const lulus = (data: AppData, slug: string) => (data.belajar.nilai[slug] ?? 0) >= NILAI_LULUS;
