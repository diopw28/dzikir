"use client";

import { useState } from "react";
import { countLabel } from "@/data/tasbih";
import { formatLongDate, formatMonthYear, lastNDays, shiftKey } from "@/lib/date";
import { totalForDay, updateData, useAppData } from "@/lib/storage";
import { useNow } from "@/lib/useToday";
import { WeekBars } from "./WeekBars";
import { Card, ProgressBar } from "./ui";

function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-primary">{value}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function StatsView() {
  const { today } = useNow();
  const data = useAppData();
  const [targetInput, setTargetInput] = useState<string | null>(null);
  const [targetMsg, setTargetMsg] = useState("");

  if (!today) return <div className="h-64 animate-pulse rounded-2xl bg-mint" aria-label="Memuat statistik" />;

  const target = data.dailyTarget;
  const todayTotal = totalForDay(data, today);
  const week = lastNDays(7, today);
  const weekValues = week.map((d) => totalForDay(data, d));
  const weekTotal = weekValues.reduce((a, b) => a + b, 0);
  const month = lastNDays(30, today);
  const monthValues = month.map((d) => totalForDay(data, d));
  const monthTotal = monthValues.reduce((a, b) => a + b, 0);
  const activeDays = monthValues.filter((v) => v > 0).length;
  const reachedDays = monthValues.filter((v) => v >= target).length;

  // Hari berturut-turut berzikir (hari ini belum dihitung jika masih 0).
  let streak = 0;
  let cursor = todayTotal > 0 ? today : shiftKey(today, -1);
  while (totalForDay(data, cursor) > 0) {
    streak++;
    cursor = shiftKey(cursor, -1);
  }

  const breakdown = Object.entries(data.counts[today] ?? {}).sort((a, b) => b[1] - a[1]);

  // Riwayat harian (hari yang memiliki data, terbaru di atas)
  const history = Object.keys(data.counts)
    .filter((d) => totalForDay(data, d) > 0)
    .sort()
    .reverse()
    .slice(0, 60);

  // Rekap per bulan kalender
  const monthly = new Map<string, number>();
  for (const d of Object.keys(data.counts)) {
    const m = d.slice(0, 7);
    monthly.set(m, (monthly.get(m) ?? 0) + totalForDay(data, d));
  }
  const monthlyRows = [...monthly.entries()].filter(([, v]) => v > 0).sort().reverse().slice(0, 12);

  function saveTarget(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(targetInput);
    if (!Number.isInteger(n) || n < 1 || n > 100000) {
      setTargetMsg("Masukkan bilangan bulat antara 1 dan 100.000.");
      return;
    }
    updateData((d) => {
      d.dailyTarget = n;
    });
    setTargetInput(null);
    setTargetMsg("Target harian disimpan.");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Hari ini" value={todayTotal} hint={`target ${target}`} />
        <Stat label="7 hari" value={weekTotal} hint={`rata-rata ${Math.round(weekTotal / 7)}/hari`} />
        <Stat label="30 hari" value={monthTotal} hint={`${activeDays} hari aktif`} />
        <Stat label="Beruntun" value={`${streak} hari`} hint="berzikir tanpa jeda" />
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">Target pribadi</h2>
          {targetInput === null && (
            <button
              type="button"
              className="text-sm font-medium text-primary"
              onClick={() => {
                setTargetInput(String(target));
                setTargetMsg("");
              }}
            >
              Ubah target
            </button>
          )}
        </div>
        {targetInput !== null ? (
          <form onSubmit={saveTarget} className="mt-3 flex flex-wrap gap-2">
            <label htmlFor="daily-target" className="sr-only">
              Target zikir per hari
            </label>
            <input
              id="daily-target"
              type="number"
              inputMode="numeric"
              min={1}
              max={100000}
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="w-40 rounded-xl border border-line px-3 py-2"
              autoFocus
            />
            <button type="submit" className="rounded-xl bg-primary px-4 py-2 font-medium text-white">
              Simpan
            </button>
            <button type="button" className="rounded-xl px-3 py-2 text-muted" onClick={() => setTargetInput(null)}>
              Batal
            </button>
          </form>
        ) : (
          <>
            <p className="mt-2 text-sm text-muted">
              {todayTotal} dari {target} zikir hari ini · target tercapai {reachedDays} dari 30 hari terakhir
            </p>
            <div className="mt-3">
              <ProgressBar value={todayTotal} max={target} label="Progres target harian" />
            </div>
          </>
        )}
        {targetMsg && (
          <p className="mt-2 text-sm text-primary" role="status">
            {targetMsg}
          </p>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Progres mingguan</h2>
          <p className="text-sm text-muted">Batang hijau penuh = target harian tercapai.</p>
          <div className="mt-4">
            <WeekBars days={week} values={weekValues} target={target} />
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold">Rincian hari ini</h2>
          {breakdown.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Belum ada zikir tercatat hari ini. Yuk, mulai dari Tasbih Digital.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {breakdown.map(([id, n]) => (
                <li key={id} className="flex items-center justify-between rounded-xl bg-mint px-3 py-2 text-sm">
                  <span>{countLabel(id)}</span>
                  <span className="font-semibold tabular-nums text-primary">{n}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold">Progres 30 hari</h2>
        <div
          className="mt-3 grid grid-cols-10 gap-1.5"
          role="img"
          aria-label={`${activeDays} hari aktif dalam 30 hari terakhir, target tercapai ${reachedDays} hari`}
        >
          {month.map((d, i) => {
            const v = monthValues[i];
            const level = v === 0 ? "bg-mint" : v >= target ? "bg-primary" : "bg-primary/40";
            return <div key={d} title={`${formatLongDate(d)}: ${v}`} className={`aspect-square rounded-md ${level}`} />;
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted" aria-hidden="true">
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-mint" /> Belum ada
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-primary/40" /> Sebagian
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-primary" /> Target tercapai
          </span>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Rekap bulanan</h2>
          {monthlyRows.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Belum ada data.</p>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="py-1 font-medium">Bulan</th>
                  <th className="py-1 text-right font-medium">Total zikir</th>
                </tr>
              </thead>
              <tbody>
                {monthlyRows.map(([m, v]) => (
                  <tr key={m} className="border-t border-line">
                    <td className="py-2">{formatMonthYear(`${m}-01`)}</td>
                    <td className="py-2 text-right font-semibold tabular-nums">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card>
          <h2 className="font-semibold">Riwayat harian</h2>
          {history.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Belum ada data.</p>
          ) : (
            <ul className="mt-3 max-h-72 overflow-y-auto text-sm">
              {history.map((d) => {
                const v = totalForDay(data, d);
                return (
                  <li key={d} className="flex items-center justify-between border-t border-line py-2 first:border-t-0">
                    <span>{formatLongDate(d)}</span>
                    <span className={`font-semibold tabular-nums ${v >= target ? "text-primary" : ""}`}>{v}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
