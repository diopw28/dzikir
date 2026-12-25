"use client";

import { useState } from "react";
import { isWaqaf } from "@/data/belajar";
import { acak, catatJawaban, type Soal } from "@/lib/belajar";
import { Card, ProgressBar, btnPrimary } from "../ui";
import { TombolSuara } from "./TombolSuara";

/** Kuis: soal yang salah muncul lagi di akhir sampai benar. Nilai dihitung dari jawaban pertama. */
export function Kuis({ soal, onSelesai }: { soal: Soal[]; onSelesai: (nilai: number) => void }) {
  const [antre, setAntre] = useState(soal);
  const [no, setNo] = useState(0);
  const [jawab, setJawab] = useState<string | null>(null);
  const [benarAwal, setBenarAwal] = useState(0);

  const s = antre[no];
  const baca = s.arah === "baca";
  const benar = jawab === s.butir.id;

  function pilih(id: string) {
    if (jawab !== null) return;
    const ok = id === s.butir.id;
    setJawab(id);
    catatJawaban(s.butir.id, ok);
    if (ok && no < soal.length) setBenarAwal((n) => n + 1);
    if (!ok) setAntre((a) => [...a, { ...s, pilihan: acak(s.pilihan) }]);
  }

  function lanjut() {
    if (no + 1 >= antre.length) {
      onSelesai(Math.round((benarAwal / soal.length) * 100));
      return;
    }
    setNo(no + 1);
    setJawab(null);
  }

  return (
    <Card className="mx-auto w-full max-w-xl">
      <ProgressBar value={no} max={antre.length} label="Kemajuan kuis" />
      <p className="mt-2 text-sm tabular-nums text-muted">
        Soal {no + 1} dari {antre.length}
        {no >= soal.length && " · mengulang yang tadi salah"}
      </p>

      <h2 className="mt-4 text-center font-medium">
        {isWaqaf(s.butir)
          ? baca
            ? "Bagaimana bunyinya saat berhenti?"
            : "Tulisan mana yang berbunyi begini saat berhenti?"
          : baca
            ? "Bagaimana bunyinya?"
            : "Mana tulisannya?"}
      </h2>
      {baca ? (
        <p className="text-center font-arabic text-6xl leading-[2.1] text-primary" lang="ar" dir="rtl">
          {s.butir.ar}
        </p>
      ) : (
        <p className="my-8 text-center text-4xl font-semibold text-primary">{s.butir.latin}</p>
      )}

      <div className="grid grid-cols-2 gap-2">
        {s.pilihan.map((p) => {
          const kunci = jawab !== null && p.id === s.butir.id;
          const salah = jawab === p.id && !kunci;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => pilih(p.id)}
              aria-disabled={jawab !== null}
              className={`min-h-14 rounded-xl border px-2 ${
                kunci
                  ? "border-primary bg-primary text-white"
                  : salah
                    ? "border-[#a33a2c] bg-[#fbeeec] text-[#882f23]"
                    : `border-line bg-white ${jawab === null ? "hover:bg-mint" : "opacity-60"}`
              }`}
            >
              {baca ? (
                <span className="text-lg font-medium">{p.latin}</span>
              ) : (
                <span className="font-arabic text-3xl leading-[2.1]" lang="ar" dir="rtl">
                  {p.ar}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 min-h-28" role="status">
        {jawab !== null && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p>
                <span className="font-semibold">{benar ? "Benar." : "Belum tepat."}</span>{" "}
                <span className="font-arabic text-2xl" lang="ar">
                  {s.butir.ar}
                </span>{" "}
                = {s.butir.latin}
                {s.butir.arti && <span className="block text-sm text-muted">Arti: {s.butir.arti}</span>}
              </p>
              <TombolSuara butir={s.butir} />
            </div>
            <button type="button" onClick={lanjut} className={`${btnPrimary} scroll-mb-24`} autoFocus>
              Lanjut
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
