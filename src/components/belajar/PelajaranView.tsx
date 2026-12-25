"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SEMUA_PELAJARAN, bentukHuruf, getPelajaran, isWaqaf, type Butir } from "@/data/belajar";
import { NILAI_LULUS, simpanNilai, soalPelajaran, type Soal } from "@/lib/belajar";
import { hentikan } from "@/lib/suara";
import { Card, btnPrimary, btnSecondary } from "../ui";
import { Kuis } from "./Kuis";
import { TombolSuara } from "./TombolSuara";

export function PelajaranView({ slug }: { slug: string }) {
  const p = getPelajaran(slug)!;
  const [soal, setSoal] = useState<Soal[] | null>(null);
  const [nilai, setNilai] = useState<number | null>(null);
  useEffect(() => hentikan, []);

  const berikut = SEMUA_PELAJARAN[SEMUA_PELAJARAN.indexOf(p) + 1];

  function mulai() {
    setNilai(null);
    setSoal(soalPelajaran(p));
    window.scrollTo({ top: 0 });
  }

  if (nilai !== null) {
    const ok = nilai >= NILAI_LULUS;
    return (
      <Card className="mx-auto w-full max-w-xl text-center">
        <p className="text-5xl font-semibold tabular-nums text-primary">{nilai}</p>
        <h2 className="mt-2 text-xl font-semibold">{ok ? "Alhamdulillah, lulus" : "Sedikit lagi"}</h2>
        <p className="mt-1 text-muted">
          {ok
            ? "Bacaan ini masuk jadwal ulang dan muncul lagi besok, saat hampir lupa."
            : `Nilai lulus ${NILAI_LULUS}. Lihat lagi kuncinya, baca keras-keras, lalu coba ulang.`}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          {ok ? (
            <Link href={berikut ? `/belajar/pelajaran/${berikut.slug}` : "/belajar/lancar"} className={btnPrimary}>
              {berikut ? `Langkah berikutnya: ${berikut.judul}` : "Latihan lancar"}
            </Link>
          ) : (
            <button type="button" onClick={mulai} className={btnPrimary}>
              Coba kuis lagi
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setNilai(null);
              setSoal(null);
            }}
            className={btnSecondary}
          >
            Lihat materi
          </button>
        </div>
      </Card>
    );
  }

  if (soal) {
    return (
      <Kuis
        soal={soal}
        onSelesai={(n) => {
          simpanNilai(slug, n);
          setNilai(n);
          setSoal(null);
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <h2 className="font-semibold">Kuncinya</h2>
        <ul className="mt-2 flex list-disc flex-col gap-2 pl-5">
          {p.kunci.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </Card>

      {p.huruf.length > 0 && (
        <Card>
          <h2 className="font-semibold">Bentuk huruf</h2>
          <div className="mt-2 divide-y divide-line">
            {p.huruf.map((x, i) => (
              <div key={x.id} className="grid gap-x-4 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">
                      {x.nama} <span className="text-muted">({x.latin})</span>
                    </p>
                    <p className="text-sm text-muted">{x.makhraj}</p>
                  </div>
                  <TombolSuara butir={p.suku[i]} />
                </div>
                <dl className="grid grid-cols-4 gap-1 text-center sm:w-72" dir="rtl">
                  {bentukHuruf(x).map((b) => (
                    <div key={b.label} className="flex flex-col-reverse">
                      <dt className="text-xs text-muted">{b.label}</dt>
                      <dd className="font-arabic text-3xl leading-[2] text-primary" lang="ar">
                        {b.ar}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Card>
      )}

      {p.huruf.length === 0 && p.suku.length > 0 && <Kisi judul="Baca per suku kata" butir={p.suku} />}
      <Kisi
        judul={p.kata.some((b) => !b.ref) ? "Baca sambung" : "Baca kata dari Al-Qur'an"}
        butir={p.kata}
        catatan={
          p.kata.some(isWaqaf)
            ? "Latin di bawah adalah bunyi saat berhenti. Rekaman bisa terdengar menyambung."
            : undefined
        }
      />

      <button type="button" onClick={mulai} className={`${btnPrimary} w-full py-3.5`}>
        Mulai kuis
      </button>
    </div>
  );
}

function Kisi({ judul, butir, catatan }: { judul: string; butir: Butir[]; catatan?: string }) {
  const [buka, setBuka] = useState<ReadonlySet<string>>(new Set());
  return (
    <Card>
      <h2 className="font-semibold">{judul}</h2>
      <p className="mt-1 text-sm text-muted">Baca keras-keras dulu, baru ketuk untuk melihat jawabannya. {catatan}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4" dir="rtl">
        {butir.map((b) => {
          const terbuka = buka.has(b.id);
          return (
            <div key={b.id} className="flex flex-col items-center rounded-xl border border-line pb-3">
              <button
                type="button"
                aria-expanded={terbuka}
                onClick={() =>
                  setBuka((s) => {
                    const n = new Set(s);
                    if (!n.delete(b.id)) n.add(b.id);
                    return n;
                  })
                }
                className="w-full rounded-xl px-2 hover:bg-mint/60"
              >
                <span className="block font-arabic text-3xl leading-[2.2] text-primary" lang="ar">
                  {b.ar}
                </span>
                <span dir="ltr" className={`block min-h-6 text-sm ${terbuka ? "font-medium" : "text-muted"}`}>
                  {terbuka ? b.latin : "Lihat bunyi"}
                </span>
                {b.arti && (
                  <span dir="ltr" className="block min-h-5 text-xs text-muted">
                    {terbuka ? b.arti : ""}
                  </span>
                )}
              </button>
              <TombolSuara butir={b} className="mt-1" />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
