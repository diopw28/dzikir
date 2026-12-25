"use client";

import Link from "next/link";
import { KATA_TERSERING, PELAJARAN, SEMUA_PELAJARAN, type Pelajaran, type Tahap } from "@/data/belajar";
import { MAKS_ULANG, idJatuhTempo, lulus } from "@/lib/belajar";
import { useAppData } from "@/lib/storage";
import { useNow } from "@/lib/useToday";
import { CheckIcon, ChevronRight } from "../icons";
import { Card, ProgressBar, btnPrimary, btnSecondary } from "../ui";

const TAHAP: { id: Tahap; judul: string; ket: string; isi: Pelajaran[] }[] = [
  { id: "huruf", judul: "Tahap 1: Kenal huruf", ket: "28 huruf lewat 8 keluarga bentuk, semuanya berbunyi \"a\" dulu.", isi: PELAJARAN.filter((p) => p.tahap === "huruf") },
  { id: "harakat", judul: "Tahap 2: Bunyi", ket: "Bunyi i, u, panjang, mati, dan tanwin.", isi: PELAJARAN.filter((p) => p.tahap === "harakat") },
  { id: "aturan", judul: "Tahap 3: Baca seperti di mushaf", ket: "Tasydid, Alif Lam, dan cara berhenti.", isi: PELAJARAN.filter((p) => p.tahap === "aturan") },
  { id: "kata", judul: "Tahap 4: Percepatan", ket: "50 bentuk kata ini mencakup sekitar 24% dari seluruh kata dalam Al-Qur'an.", isi: KATA_TERSERING },
];

export function PetaBelajar() {
  const data = useAppData();
  const { today } = useNow();
  const selesai = SEMUA_PELAJARAN.filter((p) => lulus(data, p.slug)).length;
  const berikut = SEMUA_PELAJARAN.find((p) => !lulus(data, p.slug));
  const ulang = today ? idJatuhTempo(data, today).length : 0;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-semibold">Hari ini</h2>
          <p className="text-sm tabular-nums text-muted">
            {selesai} / {SEMUA_PELAJARAN.length} langkah lulus
          </p>
        </div>
        <div className="mt-3">
          <ProgressBar value={selesai} max={SEMUA_PELAJARAN.length} label="Langkah yang sudah lulus" />
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          {ulang > 0 && (
            <Link href="/belajar/ulang" className={`${btnPrimary} flex-1`}>
              Ulang {Math.min(ulang, MAKS_ULANG)} bacaan dulu
            </Link>
          )}
          {berikut ? (
            <Link href={`/belajar/pelajaran/${berikut.slug}`} className={`${ulang > 0 ? btnSecondary : btnPrimary} flex-1`}>
              {selesai === 0 ? "Mulai" : "Lanjut"}: {berikut.judul}
            </Link>
          ) : (
            <Link href="/belajar/lancar" className={`${ulang > 0 ? btnSecondary : btnPrimary} flex-1`}>
              Latihan lancar dengan surah pendek
            </Link>
          )}
        </div>
        <p className="mt-3 text-sm text-muted">
          Sudah kenal sebagian huruf? Buka langkah mana saja dan langsung kerjakan kuisnya.
        </p>
      </Card>

      {TAHAP.map((t) => (
        <section key={t.id} aria-labelledby={`tahap-${t.id}`}>
          <h2 id={`tahap-${t.id}`} className="text-lg font-semibold">
            {t.judul}
          </h2>
          <p className="text-sm text-muted">{t.ket}</p>
          <ol className="mt-3 grid gap-2 md:grid-cols-2">
            {t.isi.map((p) => {
              const ok = lulus(data, p.slug);
              const nilai = data.belajar.nilai[p.slug];
              const contoh = p.huruf.length ? p.huruf.map((x) => x.ar).join(" ") : p.kata[0].ar;
              return (
                <li key={p.slug}>
                  <Link
                    href={`/belajar/pelajaran/${p.slug}`}
                    className={`flex h-full items-center gap-3 rounded-2xl border p-4 transition-colors ${
                      p === berikut ? "border-gold bg-[#fbf6ea] hover:bg-[#f6eed9]" : "border-line bg-white hover:bg-mint"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                        ok ? "bg-primary text-white" : "bg-mint text-primary"
                      }`}
                    >
                      {ok ? <CheckIcon width={18} height={18} aria-label="Lulus" /> : SEMUA_PELAJARAN.indexOf(p) + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{p.judul}</span>
                      <span className="block text-xs text-muted">
                        {p.ringkas}
                        {nilai !== undefined && ` · nilai ${nilai}`}
                      </span>
                    </span>
                    <span className="shrink-0 font-arabic text-xl leading-loose text-primary" lang="ar" dir="rtl">
                      {contoh}
                    </span>
                    <ChevronRight width={18} height={18} className="shrink-0 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
