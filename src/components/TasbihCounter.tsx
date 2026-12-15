"use client";

import { useState } from "react";
import { TASBIH_OPTIONS, getTasbihOption } from "@/data/tasbih";
import { dateKey } from "@/lib/date";
import { totalForDay, updateData, useAppData, useHydrated } from "@/lib/storage";
import { ConfirmDialog } from "./ConfirmDialog";
import { CheckIcon, ResetIcon } from "./icons";
import { Card, btnSecondary } from "./ui";

const PRESETS = [33, 100];

function vibrate(pattern: number | number[]) {
  try {
    if ("vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    // Getaran tidak didukung (misalnya di iPhone) — abaikan saja.
  }
}

export function TasbihCounter() {
  const data = useAppData();
  const hydrated = useHydrated();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [customValue, setCustomValue] = useState("");
  const [customError, setCustomError] = useState("");

  const today = hydrated ? dateKey() : "";
  const { selectedId, target, sessions, date } = data.tasbih;
  const option = getTasbihOption(selectedId);
  const current = date === today ? (sessions[selectedId] ?? 0) : 0;
  const todayForThis = data.counts[today]?.[selectedId] ?? 0;
  const todayTotal = hydrated ? totalForDay(data, today) : 0;

  const reached = current >= target;
  const rounds = Math.floor(current / target);
  const inRound = current % target;
  // Lingkaran progres: penuh saat target tercapai, lalu mulai putaran berikutnya.
  const ringPct = current === 0 ? 0 : inRound === 0 ? 1 : inRound / target;
  const R = 120;
  const C = 2 * Math.PI * R;

  function increment() {
    const now = dateKey();
    let hitTarget = false;
    updateData((d) => {
      if (d.tasbih.date !== now) {
        d.tasbih.sessions = {};
        d.tasbih.date = now;
      }
      const next = (d.tasbih.sessions[d.tasbih.selectedId] ?? 0) + 1;
      d.tasbih.sessions[d.tasbih.selectedId] = next;
      const day = (d.counts[now] ??= {});
      day[d.tasbih.selectedId] = (day[d.tasbih.selectedId] ?? 0) + 1;
      hitTarget = next % d.tasbih.target === 0;
    });
    if (data.settings.vibration) vibrate(hitTarget ? [90, 60, 90] : 12);
  }

  function resetSession() {
    updateData((d) => {
      d.tasbih.sessions[d.tasbih.selectedId] = 0;
    });
    setConfirmOpen(false);
  }

  function selectDhikr(id: string) {
    updateData((d) => {
      d.tasbih.selectedId = id;
    });
  }

  function setTarget(n: number) {
    updateData((d) => {
      d.tasbih.target = n;
    });
  }

  function saveCustom(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(customValue);
    if (!Number.isInteger(n) || n < 1 || n > 100000) {
      setCustomError("Masukkan bilangan bulat antara 1 dan 100.000.");
      return;
    }
    setTarget(n);
    setCustomError("");
    setCustomOpen(false);
  }

  const isCustom = !PRESETS.includes(target);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
      <Card className="flex flex-col items-center">
        {/* Kalimat zikir terpilih */}
        <p className="arabic text-center text-primary" lang="ar">
          {option.arabic}
        </p>
        <p className="text-center font-semibold">{option.latin}</p>
        <p className="text-center text-sm text-muted">{option.meaning}</p>

        {/* Tombol hitung besar */}
        <button
          type="button"
          onClick={increment}
          disabled={!hydrated}
          aria-label={`Hitung ${option.latin}. Hitungan saat ini ${current} dari target ${target}`}
          className="relative mt-5 grid aspect-square w-full max-w-[17rem] touch-manipulation select-none place-items-center rounded-full active:scale-[0.98] disabled:opacity-60"
        >
          <svg viewBox="0 0 260 260" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="130" cy="130" r={R} fill="#EAF3EC" stroke="#DDE7DF" strokeWidth="10" />
            <circle
              cx="130"
              cy="130"
              r={R}
              fill="none"
              stroke={reached ? "#C5A45D" : "#176B4D"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - ringPct)}
              className="transition-[stroke-dashoffset] duration-150"
            />
          </svg>
          <span className="relative flex flex-col items-center">
            <span className="text-6xl font-semibold tabular-nums text-primary" aria-live="polite">
              {current}
            </span>
            <span className="mt-1 text-sm text-muted">target {target}</span>
            <span className="mt-2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-white">Ketuk</span>
          </span>
        </button>

        <p className="mt-4 min-h-6 text-center text-sm font-medium" role="status">
          {reached ? (
            <span className="inline-flex items-center gap-1 text-gold-dark">
              <CheckIcon width={18} height={18} />
              Target tercapai{rounds > 1 ? ` ${rounds}×` : ""}. Alhamdulillah!
            </span>
          ) : current > 0 ? (
            <span className="text-muted">{target - current} lagi menuju target</span>
          ) : null}
        </p>

        <button type="button" onClick={() => setConfirmOpen(true)} className={`${btnSecondary} mt-3`} disabled={current === 0}>
          <ResetIcon width={18} height={18} /> Reset hitungan
        </button>
        <p className="mt-2 text-center text-xs text-muted">
          Reset hanya mengulang hitungan sesi ini. Total harian di statistik tetap tersimpan.
        </p>
      </Card>

      <div className="flex flex-col gap-4">
        {/* Pilihan zikir */}
        <Card>
          <h2 className="font-semibold">Pilih zikir</h2>
          <div role="radiogroup" aria-label="Pilih zikir" className="mt-3 flex flex-col gap-2">
            {TASBIH_OPTIONS.map((o) => {
              const active = o.id === selectedId;
              const count = date === today ? (sessions[o.id] ?? 0) : 0;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => selectDhikr(o.id)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left ${
                    active ? "border-primary bg-mint" : "border-line hover:bg-mint/60"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-medium">{o.latin}</span>
                    <span className="block text-xs text-muted">{o.meaning}</span>
                  </span>
                  {count > 0 && <span className="text-xs tabular-nums text-primary">{count}</span>}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Target */}
        <Card>
          <h2 className="font-semibold">Target hitungan</h2>
          <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Target hitungan">
            {PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={target === n}
                onClick={() => {
                  setTarget(n);
                  setCustomOpen(false);
                }}
                className={`rounded-xl border py-2 font-medium ${
                  target === n ? "border-primary bg-primary text-white" : "border-line hover:bg-mint"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={isCustom}
              onClick={() => {
                setCustomValue(isCustom ? String(target) : "");
                setCustomOpen(true);
              }}
              className={`rounded-xl border py-2 font-medium ${
                isCustom ? "border-primary bg-primary text-white" : "border-line hover:bg-mint"
              }`}
            >
              {isCustom ? target : "Lainnya"}
            </button>
          </div>
          {customOpen && (
            <form onSubmit={saveCustom} className="mt-3 flex flex-col gap-2">
              <label htmlFor="custom-target" className="text-sm font-medium">
                Target kustom
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-target"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={100000}
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  placeholder="contoh: 1000"
                  className="w-full rounded-xl border border-line px-3 py-2"
                  aria-invalid={customError ? true : undefined}
                  aria-describedby={customError ? "custom-error" : undefined}
                  autoFocus
                />
                <button type="submit" className="rounded-xl bg-primary px-4 font-medium text-white">
                  Simpan
                </button>
              </div>
              {customError && (
                <p id="custom-error" className="text-sm text-[#a33a2c]">
                  {customError}
                </p>
              )}
            </form>
          )}
        </Card>

        <Card>
          <h2 className="font-semibold">Hari ini</h2>
          <dl className="mt-2 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-mint p-3">
              <dt className="text-muted">{option.latin}</dt>
              <dd className="text-xl font-semibold tabular-nums text-primary">{todayForThis}</dd>
            </div>
            <div className="rounded-xl bg-mint p-3">
              <dt className="text-muted">Semua zikir</dt>
              <dd className="text-xl font-semibold tabular-nums text-primary">{todayTotal}</dd>
            </div>
          </dl>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset hitungan?"
        message={`Hitungan ${option.latin} (${current}) akan kembali ke 0. Total zikir hari ini di statistik tidak akan berkurang.`}
        confirmLabel="Ya, reset"
        onConfirm={resetSession}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
