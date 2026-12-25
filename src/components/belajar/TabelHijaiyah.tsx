"use client";

import { useRef, useState } from "react";
import { HURUF, SEMUA_BUTIR, bentukHuruf, sukuKata, type Huruf } from "@/data/belajar";
import { Card } from "../ui";
import { TombolSuara } from "./TombolSuara";

export function TabelHijaiyah() {
  const [pilih, setPilih] = useState<Huruf>(HURUF[1]);
  const detail = useRef<HTMLDivElement>(null);

  function buka(x: Huruf) {
    setPilih(x);
    // Di HP rincian ada di atas tabel, jadi pastikan terlihat.
    const el = detail.current;
    if (el && el.getBoundingClientRect().top < 56) el.scrollIntoView({ block: "start" });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
      <div ref={detail} className="scroll-mt-16 lg:order-2">
        <Rincian x={pilih} />
      </div>
      <div dir="rtl" className="grid grid-cols-4 content-start gap-2 sm:grid-cols-7 lg:order-1">
        {HURUF.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => buka(x)}
            aria-pressed={x === pilih}
            aria-label={x.nama}
            className={`flex flex-col items-center rounded-xl border pb-2 ${
              x === pilih ? "border-primary bg-mint" : "border-line bg-white hover:bg-mint/60"
            }`}
          >
            <span className="font-arabic text-3xl leading-[2]" lang="ar">
              {x.ar}
            </span>
            <span dir="ltr" className="text-xs text-muted">
              {x.latin}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Rincian({ x }: { x: Huruf }) {
  const suku = ["\u064e", "\u0650", "\u064f"].map((v) => sukuKata(x, v));
  const contoh = SEMUA_BUTIR.get(`k:${x.contoh}`);
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold" aria-live="polite">
          {x.nama}
        </h2>
        <span className="font-arabic text-5xl leading-[1.6] text-primary" lang="ar">
          {x.ar}
        </span>
      </div>
      <p className="mt-1 text-sm">{x.makhraj}</p>
      <dl className="mt-4 grid grid-cols-4 gap-2 text-center" dir="rtl">
        {bentukHuruf(x).map((b) => (
          <div key={b.label} className="flex flex-col-reverse rounded-xl bg-mint pb-2">
            <dt className="text-xs text-muted">{b.label}</dt>
            <dd className="font-arabic text-2xl leading-[2.1]" lang="ar">
              {b.ar}
            </dd>
          </div>
        ))}
      </dl>
      {!x.sambung && <p className="mt-2 text-sm text-muted">Tidak menyambung ke huruf sesudahnya.</p>}
      <div className="mt-4 grid grid-cols-3 gap-2" dir="rtl">
        {suku.map((b) => (
          <div key={b.id} className="flex flex-col items-center gap-1 rounded-xl border border-line pb-3">
            <span className="font-arabic text-3xl leading-[2.1]" lang="ar">
              {b.ar}
            </span>
            <span dir="ltr" className="text-sm font-medium">
              {b.latin}
            </span>
            <TombolSuara butir={b} />
          </div>
        ))}
      </div>
      {contoh && (
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
          <div>
            <p className="text-sm font-medium">Contoh dari Al-Qur&apos;an</p>
            <p className="text-sm text-muted">{contoh.latin}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-arabic text-3xl leading-[2]" lang="ar" dir="rtl">
              {contoh.ar}
            </span>
            <TombolSuara butir={contoh} />
          </div>
        </div>
      )}
    </Card>
  );
}
