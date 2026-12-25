"use client";

import Link from "next/link";
import { doaOfTheDay } from "@/data/doa";
import { renunganOfTheDay } from "@/data/renungan";
import { dayOfYear, dayPart, formatLongDate, lastNDays } from "@/lib/date";
import { totalForDay, useAppData } from "@/lib/storage";
import { useNow } from "@/lib/useToday";
import { BookIcon, ChevronRight, HandsIcon, LearnIcon, MoonIcon, SunIcon, TasbihIcon } from "./icons";
import { SupportedBy } from "./SupportedBy";
import { WeekBars } from "./WeekBars";
import { Card, ProgressBar, SourceBadge, btnPrimary } from "./ui";

const GREETING: Record<ReturnType<typeof dayPart>, string> = {
  subuh: "Selamat subuh",
  pagi: "Selamat pagi",
  siang: "Selamat siang",
  sore: "Selamat sore",
  malam: "Selamat malam",
};

export function HomeDashboard() {
  const { today, time } = useNow();
  const data = useAppData();
  const ready = today !== "";

  const hour = ready ? Number(time.slice(0, 2)) : 6;
  const part = dayPart(hour);
  const dayNum = ready ? dayOfYear(today) : 0;
  const renungan = renunganOfTheDay(dayNum);
  const doa = doaOfTheDay(dayNum);

  const total = ready ? totalForDay(data, today) : 0;
  const target = data.dailyTarget;
  const week = ready ? lastNDays(7, today) : [];
  const weekValues = week.map((d) => totalForDay(data, d));
  const suggestEvening = hour >= 15 || hour < 3;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Salam */}
      <section className="rounded-2xl bg-primary p-6 text-white md:col-span-2">
        <p className="arabic text-[1.9rem] leading-normal text-gold" lang="ar">
          السَّلَامُ عَلَيْكُمْ
        </p>
        <h1 className="mt-1 text-2xl font-semibold">Assalamu&apos;alaikum</h1>
        <p className="mt-1 text-white/85">
          {ready ? `${GREETING[part]} · ${formatLongDate(today)}` : "Ingat Allah, setiap waktu."}
        </p>
      </section>

      {/* Progres hari ini */}
      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Zikir hari ini</h2>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-semibold tabular-nums text-primary">{total}</span>
          <span className="text-muted">/ {target} target</span>
        </p>
        <div className="mt-3">
          <ProgressBar value={total} max={target} label="Progres zikir hari ini" />
        </div>
        <p className="mt-2 text-sm text-muted">
          {total >= target
            ? "Alhamdulillah, target harian Anda tercapai."
            : `${target - total} lagi untuk mencapai target harian.`}
        </p>
        <Link href="/tasbih" className={`${btnPrimary} mt-4 w-full`}>
          <TasbihIcon width={20} height={20} /> Lanjut berzikir
        </Link>
      </Card>

      {/* Pengingat harian */}
      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Pengingat hari ini</h2>
        <p className="arabic mt-2 text-right text-ink" lang="ar">
          {renungan.arabic}
        </p>
        <p className="mt-2 italic text-ink">&ldquo;{renungan.translation}&rdquo;</p>
        <SourceBadge kind={renungan.kind} source={renungan.source} />
      </Card>

      {/* Pintasan */}
      <section className="md:col-span-2" aria-labelledby="pintasan">
        <h2 id="pintasan" className="sr-only">
          Pintasan
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            {
              href: "/dzikir/pagi",
              label: "Zikir Pagi",
              hint: "Setelah Subuh",
              Icon: SunIcon,
              highlight: !suggestEvening,
            },
            {
              href: "/dzikir/petang",
              label: "Zikir Petang",
              hint: "Setelah Asar",
              Icon: MoonIcon,
              highlight: suggestEvening,
            },
            { href: "/tasbih", label: "Tasbih Digital", hint: "Hitung zikir", Icon: TasbihIcon, highlight: false },
            { href: "/doa", label: "Doa Harian", hint: "Doa sehari-hari", Icon: HandsIcon, highlight: false },
          ].map(({ href, label, hint, Icon, highlight }) => (
            <Link
              key={href}
              href={href}
              className={`flex flex-col gap-2 rounded-2xl border p-4 transition-colors ${
                highlight && ready
                  ? "border-gold bg-[#fbf6ea] hover:bg-[#f6eed9]"
                  : "border-line bg-white hover:bg-mint"
              }`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-primary">
                <Icon />
              </span>
              <span className="font-semibold">{label}</span>
              <span className="text-xs text-muted">
                {highlight && ready ? "Dianjurkan sekarang" : hint}
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/belajar"
          className="mt-3 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:bg-mint"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint text-primary">
            <LearnIcon />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Belajar baca Al-Qur&apos;an</span>
            <span className="block text-xs text-muted">Dari huruf hijaiyah sampai lancar, 10 menit sehari</span>
          </span>
          <ChevronRight width={20} height={20} className="text-primary" />
        </Link>
      </section>

      {/* Doa hari ini */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Doa hari ini</h2>
          <Link href={`/doa#${doa.id}`} className="flex items-center text-sm font-medium text-primary">
            Semua doa <ChevronRight width={16} height={16} />
          </Link>
        </div>
        <h3 className="mt-2 font-semibold">{doa.title}</h3>
        <p className="arabic mt-1 text-right" lang="ar">
          {doa.arabic}
        </p>
        <p className="latin-text mt-1 text-sm italic text-primary">{doa.latin}</p>
        <p className="translation-text mt-1 text-sm">{doa.translation}</p>
        <SourceBadge kind={doa.kind} source={doa.source} />
      </Card>

      {/* Progres mingguan */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">7 hari terakhir</h2>
          <Link href="/statistik" className="flex items-center text-sm font-medium text-primary">
            Statistik <ChevronRight width={16} height={16} />
          </Link>
        </div>
        <div className="mt-4">
          {ready ? (
            <WeekBars days={week} values={weekValues} target={target} compact />
          ) : (
            <div className="h-28 animate-pulse rounded-xl bg-mint" />
          )}
        </div>
        <Link href="/dzikir" className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
          <BookIcon width={18} height={18} /> Buka Pustaka Zikir
        </Link>
      </Card>
      <SupportedBy className="text-center md:col-span-2 md:hidden" />
    </div>
  );
}
