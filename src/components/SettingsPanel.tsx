"use client";

import { useRef, useState } from "react";
import {
  exportData,
  replaceAllData,
  resetAllData,
  updateData,
  useAppData,
  useHydrated,
  type ArabicSize,
} from "@/lib/storage";
import { dateKey } from "@/lib/date";
import { ConfirmDialog } from "./ConfirmDialog";
import { InstallButton } from "./InstallButton";
import { SupportedBy } from "./SupportedBy";
import { Card, Toggle, btnDanger, btnSecondary } from "./ui";

const SIZES: { id: ArabicSize; label: string }[] = [
  { id: "sm", label: "Kecil" },
  { id: "md", label: "Sedang" },
  { id: "lg", label: "Besar" },
  { id: "xl", label: "Sangat besar" },
];

export function SettingsPanel() {
  const data = useAppData();
  const hydrated = useHydrated();
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [targetDraft, setTargetDraft] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [pendingImport, setPendingImport] = useState<unknown>(null);
  const s = data.settings;

  function flash(msg: string) {
    setStatus(msg);
    window.setTimeout(() => setStatus(""), 3000);
  }

  function setSetting<K extends keyof typeof s>(key: K, value: (typeof s)[K]) {
    updateData((d) => {
      d.settings[key] = value;
    });
    flash("Pengaturan tersimpan.");
  }

  function saveTarget() {
    if (targetDraft === null) return;
    const n = Number(targetDraft);
    if (!Number.isInteger(n) || n < 1 || n > 100000) {
      flash("Target harus bilangan bulat antara 1 dan 100.000.");
      return;
    }
    updateData((d) => {
      d.dailyTarget = n;
    });
    setTargetDraft(null);
    flash("Target harian tersimpan.");
  }

  function download() {
    const blob = new Blob([exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dzikir-cadangan-${dateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash("File cadangan diunduh.");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const json = JSON.parse(await file.text());
      if (typeof json !== "object" || json === null || !("counts" in json)) throw new Error("format");
      setPendingImport(json);
    } catch {
      flash("File tidak valid. Pilih file cadangan DZIKIR (.json).");
    }
  }

  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-mint" aria-label="Memuat pengaturan" />;

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <h2 className="font-semibold">Target & tasbih</h2>
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <label htmlFor="settings-target" className="font-medium">
            Target zikir harian
          </label>
          <div className="flex gap-2">
            <input
              id="settings-target"
              type="number"
              inputMode="numeric"
              min={1}
              max={100000}
              value={targetDraft ?? String(data.dailyTarget)}
              onChange={(e) => setTargetDraft(e.target.value)}
              className="w-28 rounded-xl border border-line px-3 py-2"
            />
            <button
              type="button"
              onClick={saveTarget}
              disabled={targetDraft === null}
              className="rounded-xl bg-primary px-4 font-medium text-white disabled:opacity-40"
            >
              Simpan
            </button>
          </div>
        </div>
        <div className="border-t border-line">
          <Toggle
            checked={s.vibration}
            onChange={(v) => setSetting("vibration", v)}
            label="Getaran saat menghitung"
            description="Hanya berfungsi di perangkat yang mendukung (umumnya Android)."
          />
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold">Tampilan bacaan</h2>
        <fieldset className="py-3">
          <legend className="font-medium">Ukuran huruf Arab</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SIZES.map((o) => (
              <label
                key={o.id}
                className={`cursor-pointer rounded-xl border py-2 text-center text-sm font-medium has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gold ${
                  s.arabicSize === o.id ? "border-primary bg-primary text-white" : "border-line hover:bg-mint"
                }`}
              >
                <input
                  type="radio"
                  name="arabic-size"
                  value={o.id}
                  checked={s.arabicSize === o.id}
                  onChange={() => setSetting("arabicSize", o.id)}
                  className="sr-only"
                />
                {o.label}
              </label>
            ))}
          </div>
          <p className="arabic mt-3 rounded-xl bg-mint px-3 text-center" lang="ar" aria-label="Contoh teks Arab">
            سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
          </p>
        </fieldset>
        <div className="divide-y divide-line border-t border-line">
          <Toggle checked={s.showLatin} onChange={(v) => setSetting("showLatin", v)} label="Tampilkan teks latin" />
          <Toggle
            checked={s.showTranslation}
            onChange={(v) => setSetting("showTranslation", v)}
            label="Tampilkan terjemahan"
          />
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold">Pasang aplikasi</h2>
        <div className="mt-3">
          <InstallButton />
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold">Data & privasi</h2>
        <p className="mt-1 text-sm text-muted">
          DZIKIR tidak memerlukan akun. Semua data hanya tersimpan di browser perangkat ini dan tidak dikirim ke server
          mana pun. Menghapus data browser akan menghapus data DZIKIR — buat cadangan secara berkala.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={btnSecondary} onClick={download}>
            Unduh cadangan
          </button>
          <button type="button" className={btnSecondary} onClick={() => fileRef.current?.click()}>
            Pulihkan dari cadangan
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onFile} />
          <button type="button" className={btnDanger} onClick={() => setResetOpen(true)}>
            Hapus semua data
          </button>
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold">Tentang DZIKIR</h2>
        <p className="mt-1 text-sm text-muted">
          Versi 1.0 · Gratis untuk semua, tanpa iklan, tanpa sistem pembayaran. Konten zikir dan doa disertai sumber dari
          Al-Qur&apos;an dan hadits. Jika menemukan kekeliruan teks, mohon sampaikan agar dapat segera diperbaiki.
        </p>
        <SupportedBy className="mt-3" />
      </Card>

      <p className="min-h-5 text-center text-sm text-primary" role="status" aria-live="polite">
        {status}
      </p>

      <ConfirmDialog
        open={resetOpen}
        title="Hapus semua data?"
        message="Semua hitungan, statistik, pengingat, dan pengaturan akan dihapus permanen dari perangkat ini. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Hapus semua"
        onConfirm={() => {
          resetAllData();
          setResetOpen(false);
          setTargetDraft(null);
          flash("Semua data telah dihapus.");
        }}
        onCancel={() => setResetOpen(false)}
      />
      <ConfirmDialog
        open={pendingImport !== null}
        title="Pulihkan dari cadangan?"
        message="Data saat ini akan diganti dengan isi file cadangan."
        confirmLabel="Pulihkan"
        onConfirm={() => {
          replaceAllData(pendingImport);
          setPendingImport(null);
          setTargetDraft(null);
          flash("Data berhasil dipulihkan.");
        }}
        onCancel={() => setPendingImport(null)}
      />
    </div>
  );
}
