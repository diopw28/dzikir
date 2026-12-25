import type { Metadata } from "next";
import { PetaBelajar } from "@/components/belajar/PetaBelajar";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Belajar Baca Al-Qur'an",
  description: "Belajar membaca Al-Qur'an dari nol: huruf hijaiyah, harakat, tajwid dasar, kata tersering, dan latihan surah pendek. Gratis.",
};

export default function BelajarPage() {
  return (
    <>
      <PageHeader title="Belajar baca Al-Qur'an" subtitle="Satu langkah sehari, sekitar 10 menit, dari huruf pertama sampai surah pendek." />
      <PetaBelajar />
    </>
  );
}
