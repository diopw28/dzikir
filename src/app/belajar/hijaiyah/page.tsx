import type { Metadata } from "next";
import { TabelHijaiyah } from "@/components/belajar/TabelHijaiyah";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Huruf Hijaiyah",
  description: "28 huruf hijaiyah lengkap dengan bentuk awal, tengah, akhir, tempat keluar huruf, dan contoh kata dari Al-Qur'an.",
};

export default function HijaiyahPage() {
  return (
    <>
      <PageHeader title="Huruf hijaiyah" subtitle="Ketuk huruf untuk melihat bentuk sambung, cara mengucapkan, dan contohnya." />
      <TabelHijaiyah />
    </>
  );
}
