"use client";

import { useEffect, useRef, useState } from "react";
import { SURAH } from "@/data/belajar-teks";
import { updateData, useAppData } from "@/lib/storage";
import { hentikan, putar, urlAyat, urlKata } from "@/lib/suara";
import { SoundIcon } from "../icons";
import { Card, btnPrimary, btnSecondary } from "../ui";

const TANDA_WAQAF = /^[\u06d6-\u06dc]+$/;

function lama(detik: number) {
  return detik < 60 ? `${detik} dtk` : `${Math.floor(detik / 60)} mnt ${detik % 60} dtk`;
}

export function LancarView() {
  const data = useAppData();
  const [no, setNo] = useState(SURAH[0].no);
  const [aktif, setAktif] = useState<string | null>(null);
  const [mulai, setMulai] = useState<number | null>(null);
  const [galat, setGalat] = useState(false);
  const urutan = useRef(0);
  const surah = SURAH.find((s) => s.no === no)!;
  const catatan = data.belajar.lancar[String(no)] ?? [];

  useEffect(
    () => () => {
      urutan.current++;
      hentikan();
    },
    [],
  );

  function berhenti() {
    urutan.current++;
    hentikan();
    setAktif(null);
  }

  async function mainkan(daftar: { kunci: string; url: string }[]) {
    const sesi = ++urutan.current;
    setGalat(false);
    for (const { kunci, url } of daftar) {
      setAktif(kunci);
      const ok = await putar(url);
      if (sesi !== urutan.current) return;
      if (!ok) {
        setGalat(true);
        break;
      }
    }
    setAktif(null);
  }

  function selesaiBaca() {
    if (mulai === null) return;
    const detik = Math.max(1, Math.round((Date.now() - mulai) / 1000));
    setMulai(null);
    updateData((d) => {
      const k = String(no);
      d.belajar.lancar[k] = [...(d.belajar.lancar[k] ?? []), detik].slice(-5);
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
      <Card className="lg:order-1">
        <div className="-mx-1 flex flex-wrap gap-2" role="group" aria-label="Pilih surah">
          {SURAH.map((s) => (
            <button
              key={s.no}
              type="button"
              aria-pressed={s.no === no}
              onClick={() => {
                berhenti();
                setMulai(null);
                setNo(s.no);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                s.no === no ? "border-primary bg-primary text-white" : "border-line hover:bg-mint"
              }`}
            >
              {s.nama}
            </button>
          ))}
        </div>

        {surah.no !== 1 && (
          <p className="arabic mt-4 text-center text-gold-dark" lang="ar">
            {SURAH[0].ayat[0]}
          </p>
        )}
        <ol className="mt-3 divide-y divide-line">
          {surah.ayat.map((teks, i) => {
            const kunci = `a${i + 1}`;
            let urut = 0;
            return (
              <li key={i} className={`flex items-start gap-3 rounded-xl px-2 py-2 ${aktif === kunci ? "bg-mint" : ""}`}>
                <button
                  type="button"
                  onClick={() => (aktif === kunci ? berhenti() : mainkan([{ kunci, url: urlAyat(no, i + 1) }]))}
                  aria-label={aktif === kunci ? "Hentikan" : `Dengarkan ayat ${i + 1}`}
                  className="mt-3 flex h-10 shrink-0 items-center gap-1 rounded-full bg-mint px-3 text-sm tabular-nums text-primary hover:bg-line"
                >
                  <SoundIcon width={18} height={18} /> {i + 1}
                </button>
                <p className="arabic flex-1 text-right" lang="ar">
                  {teks.split(" ").map((kata, j) => {
                    if (TANDA_WAQAF.test(kata)) return ` ${kata}`;
                    urut++;
                    const ref = `${no}:${i + 1}:${urut}`;
                    return (
                      <span key={j}>
                        {j > 0 && " "}
                        <button
                          type="button"
                          onClick={() => mainkan([{ kunci: ref, url: urlKata(ref) }])}
                          className={`inline cursor-pointer rounded px-0.5 hover:bg-mint ${aktif === ref ? "bg-gold/40" : ""}`}
                        >
                          {kata}
                        </button>
                      </span>
                    );
                  })}
                </p>
              </li>
            );
          })}
        </ol>
        {galat && (
          <p role="status" className="mt-2 text-sm text-[#a33a2c]">
            Suara tidak bisa diputar. Cek sambungan internet, lalu coba lagi.
          </p>
        )}
      </Card>

      <div className="flex flex-col gap-4 lg:order-2">
        <Card>
          <h2 className="font-semibold">Dengar, tirukan, baca</h2>
          <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5 text-sm">
            <li>Dengarkan satu surah sambil mata mengikuti tulisan.</li>
            <li>Putar per ayat, lalu tirukan. Ketuk satu kata kalau ragu.</li>
            <li>Baca sendiri tiga kali. Tekan tombol di bawah untuk mencatat waktunya.</li>
          </ol>
          <div className="mt-4 flex flex-col gap-2">
            {aktif?.startsWith("a") ? (
              <button type="button" onClick={berhenti} className={btnSecondary}>
                Hentikan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => mainkan(surah.ayat.map((_, i) => ({ kunci: `a${i + 1}`, url: urlAyat(no, i + 1) })))}
                className={btnSecondary}
              >
                <SoundIcon width={20} height={20} /> Dengarkan satu surah
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (mulai !== null) return selesaiBaca();
                berhenti();
                setMulai(Date.now());
              }}
              className={btnPrimary}
            >
              {mulai !== null ? "Selesai membaca" : "Mulai baca sendiri"}
            </button>
          </div>
          {catatan.length > 0 && (
            <div className="mt-4 text-sm">
              <p className="font-medium">Bacaan terakhir</p>
              <p className="tabular-nums text-muted">{catatan.map(lama).join(" → ")}</p>
            </div>
          )}
        </Card>
        <Card>
          <h2 className="font-semibold">Lancar, bukan terburu-buru</h2>
          <p className="mt-1 text-sm">
            Catatan waktu hanya untuk melihat apakah Anda makin jarang tersendat. Allah memerintahkan membaca
            Al-Qur&apos;an dengan tartil (QS. Al-Muzzammil 73:4). Kalau ada huruf tertukar, pelankan lagi.
          </p>
        </Card>
      </div>
    </div>
  );
}
