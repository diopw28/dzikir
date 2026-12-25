"use client";

import Link from "next/link";
import { useState } from "react";
import { MAKS_ULANG, idJatuhTempo, soalUlang, type Soal } from "@/lib/belajar";
import { formatLongDate } from "@/lib/date";
import { useAppData } from "@/lib/storage";
import { useNow } from "@/lib/useToday";
import { Card, btnPrimary } from "../ui";
import { Kuis } from "./Kuis";

export function UlangView() {
  const data = useAppData();
  const { today } = useNow();
  const [soal, setSoal] = useState<Soal[] | null>(null);
  const [nilai, setNilai] = useState<number | null>(null);

  if (!today) return <div className="h-48 animate-pulse rounded-2xl bg-mint" />;

  if (soal) {
    return (
      <Kuis
        soal={soal}
        onSelesai={(n) => {
          setNilai(n);
          setSoal(null);
        }}
      />
    );
  }

  const ids = idJatuhTempo(data, today);
  const jadwal = Object.values(data.belajar.kotak).map((v) => v.jatuh).filter((d) => d > today).sort();

  return (
    <Card className="mx-auto w-full max-w-xl">
      {nilai !== null && <p className="mb-2 font-medium text-primary">Selesai. {nilai}% benar pada percobaan pertama.</p>}
      {ids.length > 0 ? (
        <>
          <h2 className="text-xl font-semibold">{ids.length} bacaan perlu diulang</h2>
          <p className="mt-1 text-muted">Yang paling sering salah muncul lebih dulu. Sekali latihan paling banyak {MAKS_ULANG} soal.</p>
          <button
            type="button"
            onClick={() => {
              setNilai(null);
              setSoal(soalUlang(ids));
            }}
            className={`${btnPrimary} mt-4 w-full`}
          >
            Mulai mengulang
          </button>
        </>
      ) : (
        <>
          <h2 className="text-xl font-semibold">Belum ada yang perlu diulang</h2>
          <p className="mt-1 text-muted">
            {jadwal.length
              ? `Jadwal berikutnya: ${formatLongDate(jadwal[0])}.`
              : "Selesaikan kuis di satu langkah, lalu bacaannya muncul di sini besok."}
          </p>
          <Link href="/belajar" className={`${btnPrimary} mt-4 w-full`}>
            Ke daftar langkah
          </Link>
        </>
      )}
    </Card>
  );
}
