import type { Metadata } from "next";
import { SettingsPanel } from "@/components/SettingsPanel";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pengaturan",
  description: "Atur target harian, tampilan bacaan, dan data DZIKIR Anda.",
};

export default function PengaturanPage() {
  return (
    <>
      <PageHeader title="Pengaturan" subtitle="Semua perubahan tersimpan otomatis di perangkat ini." />
      <SettingsPanel />
    </>
  );
}
