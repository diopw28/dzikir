"use client";

import { useState } from "react";
import {
  notificationPermission,
  requestNotificationPermission,
  showNotification,
  type PermissionState,
} from "@/lib/notifications";
import { DEFAULT_REMINDERS, updateData, useAppData, useHydrated, type Reminder } from "@/lib/storage";
import { ConfirmDialog } from "./ConfirmDialog";
import { BellIcon } from "./icons";
import { Card, Toggle, btnPrimary, btnSecondary } from "./ui";

const PERMISSION_TEXT: Record<PermissionState, string> = {
  granted: "Diizinkan — notifikasi dapat ditampilkan.",
  denied: "Ditolak — buka pengaturan situs di browser Anda untuk mengizinkan notifikasi DZIKIR.",
  default: "Belum diminta — ketuk tombol di bawah untuk mengizinkan notifikasi.",
  unsupported: "Browser ini tidak mendukung notifikasi. Di iPhone/iPad, pasang DZIKIR ke Layar Utama terlebih dahulu (iOS 16.4+).",
};

function newId() {
  return "custom-" + Math.random().toString(36).slice(2, 9);
}

export function ReminderSettings() {
  const data = useAppData();
  const hydrated = useHydrated();
  // Aman dibaca langsung: komponen ini hanya menampilkan isi setelah berjalan di browser.
  const [permission, setPermission] = useState<PermissionState>(() => notificationPermission());
  const [status, setStatus] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Reminder | null>(null);
  const { enabled, items } = data.reminders;

  function flash(msg: string) {
    setStatus(msg);
    window.setTimeout(() => setStatus(""), 2500);
  }

  function patch(id: string, change: Partial<Reminder>) {
    updateData((d) => {
      const r = d.reminders.items.find((x) => x.id === id);
      if (r) Object.assign(r, change);
      // Jika jam diubah, izinkan pengingat berbunyi lagi hari ini.
      if (change.time) delete d.reminders.lastFired[id];
    });
    flash("Pengaturan tersimpan.");
  }

  async function toggleMaster(v: boolean) {
    if (v && permission !== "granted") {
      const p = await requestNotificationPermission();
      setPermission(p);
    }
    updateData((d) => {
      d.reminders.enabled = v;
    });
    flash(v ? "Pengingat diaktifkan." : "Pengingat dinonaktifkan.");
  }

  async function askPermission() {
    const p = await requestNotificationPermission();
    setPermission(p);
  }

  async function testNotification() {
    const ok = await showNotification("DZIKIR · Uji pengingat", "Ingat Allah, setiap waktu. Notifikasi berfungsi dengan baik.");
    flash(ok ? "Notifikasi uji dikirim." : "Notifikasi gagal ditampilkan. Periksa izin notifikasi.");
  }

  function addReminder() {
    updateData((d) => {
      d.reminders.items.push({
        id: newId(),
        label: "Pengingat kustom",
        time: "20:00",
        enabled: true,
        message: "Saatnya berzikir. Ingat Allah, setiap waktu.",
      });
    });
    flash("Pengingat baru ditambahkan.");
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    updateData((d) => {
      d.reminders.items = d.reminders.items.filter((r) => r.id !== id);
      delete d.reminders.lastFired[id];
    });
    setDeleteTarget(null);
    flash("Pengingat dihapus.");
  }

  function restoreDefaults() {
    updateData((d) => {
      d.reminders.items = DEFAULT_REMINDERS.map((r) => ({ ...r }));
      d.reminders.lastFired = {};
    });
    flash("Jadwal bawaan dipulihkan.");
  }

  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-mint" aria-label="Memuat pengaturan" />;

  return (
    <div className="flex flex-col gap-4">
      <Card className="border-gold/50 bg-[#fbf6ea]">
        <h2 className="font-semibold">Penting: cara kerja pengingat</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>
            Di versi ini, pengingat <strong>hanya muncul selama DZIKIR masih terbuka</strong> di browser atau aplikasi
            terpasang (boleh di tab lain/di latar belakang).
          </li>
          <li>
            Jika browser atau aplikasi <strong>ditutup sepenuhnya</strong>, pengingat <strong>tidak akan muncul</strong>.
            Notifikasi saat aplikasi tertutup (push notification) direncanakan untuk versi berikutnya.
          </li>
          <li>Ponsel dapat menunda aktivitas latar belakang untuk menghemat baterai, sehingga pengingat bisa terlambat.</li>
          <li>Pengingat yang terlewat lebih dari 15 menit tidak akan dikirim susulan.</li>
        </ul>
      </Card>

      <Card>
        <Toggle
          checked={enabled}
          onChange={toggleMaster}
          label="Aktifkan pengingat"
          description="Tampilkan notifikasi pada jam yang Anda pilih."
        />
        <div className="mt-2 rounded-xl bg-mint p-3 text-sm">
          <p>
            <span className="font-medium">Izin notifikasi: </span>
            {PERMISSION_TEXT[permission]}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {permission === "default" && (
              <button type="button" className={btnPrimary} onClick={askPermission}>
                <BellIcon width={18} height={18} /> Izinkan notifikasi
              </button>
            )}
            {permission === "granted" && (
              <button type="button" className={btnSecondary} onClick={testNotification}>
                Kirim notifikasi uji
              </button>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Jadwal pengingat (WIB)</h2>
          <button type="button" className="text-sm font-medium text-primary" onClick={restoreDefaults}>
            Pulihkan bawaan
          </button>
        </div>
        {items.length === 0 && <p className="mt-3 text-sm text-muted">Belum ada jadwal. Tambahkan pengingat baru.</p>}
        <ul className={`mt-3 flex flex-col gap-3 ${enabled ? "" : "opacity-60"}`}>
          {items.map((r) => (
            <li key={`${r.id}-${r.label}-${r.message}`} className="rounded-xl border border-line p-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="sr-only" htmlFor={`label-${r.id}`}>
                  Nama pengingat
                </label>
                <input
                  id={`label-${r.id}`}
                  defaultValue={r.label}
                  maxLength={40}
                  onBlur={(e) => {
                    const v = e.target.value.trim();
                    if (v && v !== r.label) patch(r.id, { label: v });
                  }}
                  className="min-w-0 flex-1 rounded-lg border border-transparent px-2 py-1 font-medium hover:border-line focus:border-line"
                />
                <label className="sr-only" htmlFor={`time-${r.id}`}>
                  Jam pengingat {r.label}
                </label>
                <input
                  id={`time-${r.id}`}
                  type="time"
                  value={r.time}
                  onChange={(e) => e.target.value && patch(r.id, { time: e.target.value })}
                  className="rounded-lg border border-line px-2 py-1 tabular-nums"
                />
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={r.enabled}
                    onChange={(e) => patch(r.id, { enabled: e.target.checked })}
                    className="h-5 w-5 accent-primary"
                  />
                  Aktif
                </label>
              </div>
              <label className="mt-2 block text-xs text-muted" htmlFor={`msg-${r.id}`}>
                Pesan pengingat
              </label>
              <input
                id={`msg-${r.id}`}
                defaultValue={r.message}
                maxLength={140}
                onBlur={(e) => {
                  const v = e.target.value.trim();
                  if (v && v !== r.message) patch(r.id, { message: v });
                }}
                className="mt-1 w-full rounded-lg border border-line px-2 py-1 text-sm"
              />
              <div className="mt-2 text-right">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(r)}
                  className="text-sm font-medium text-[#a33a2c]"
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" onClick={addReminder} className={`${btnSecondary} mt-4 w-full`}>
          + Tambah pengingat kustom
        </button>
      </Card>

      <p className="min-h-5 text-center text-sm text-primary" role="status" aria-live="polite">
        {status}
      </p>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Hapus pengingat?"
        message={`Pengingat "${deleteTarget?.label ?? ""}" akan dihapus.`}
        confirmLabel="Hapus"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
