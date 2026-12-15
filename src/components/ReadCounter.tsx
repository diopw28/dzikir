"use client";

import { useState } from "react";
import { LIBRARY_COUNT_ID, addCount, useAppData } from "@/lib/storage";
import { CheckIcon } from "./icons";

/** Tombol hitung kecil di setiap bacaan pada Pustaka Zikir. */
export function ReadCounter({ repeat, title }: { repeat: number; title: string }) {
  const [count, setCount] = useState(0);
  const { settings } = useAppData();
  const done = count >= repeat;

  function tap() {
    if (done) {
      setCount(0);
      return;
    }
    setCount((c) => c + 1);
    addCount(LIBRARY_COUNT_ID);
    try {
      if (settings.vibration && "vibrate" in navigator) navigator.vibrate(count + 1 >= repeat ? [60, 40, 60] : 10);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={tap}
      aria-label={
        done ? `${title} selesai dibaca. Ketuk untuk mengulang` : `Hitung bacaan ${title}: ${count} dari ${repeat}`
      }
      className={`inline-flex min-w-28 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold tabular-nums ${
        done ? "bg-gold text-white" : "bg-primary text-white hover:bg-primary-dark"
      }`}
    >
      {done ? (
        <>
          <CheckIcon width={16} height={16} /> Selesai
        </>
      ) : (
        <>
          {count} / {repeat}
        </>
      )}
    </button>
  );
}
