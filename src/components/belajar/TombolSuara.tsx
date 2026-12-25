"use client";

import { useState } from "react";
import type { Butir } from "@/data/belajar";
import { putar, ucapkan, urlKata, useAdaSuaraArab } from "@/lib/suara";
import { SoundIcon } from "../icons";

/** Kata → rekaman qari. Suku kata → suara Arab perangkat (tombol hilang bila tidak ada). */
export function TombolSuara({ butir, className = "" }: { butir: Butir; className?: string }) {
  const adaSuara = useAdaSuaraArab();
  const [gagal, setGagal] = useState(false);
  if (!butir.ref && !adaSuara) return null;

  async function klik() {
    setGagal(false);
    const ok = butir.ref ? await putar(urlKata(butir.ref)) : ucapkan(butir.ar);
    if (!ok) setGagal(true);
  }

  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={klik}
        aria-label={`Dengarkan ${butir.latin}`}
        className="grid h-10 w-10 place-items-center rounded-full bg-mint text-primary hover:bg-line"
      >
        <SoundIcon width={20} height={20} />
      </button>
      {gagal && (
        <span role="status" className="mt-1 text-xs text-[#a33a2c]">
          Suara tidak bisa diputar. Cek internet.
        </span>
      )}
    </span>
  );
}
