import type { Metadata } from "next";
import { LancarView } from "@/components/belajar/LancarView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Latihan Lancar",
  description: "Latihan melancarkan bacaan dengan Al-Fatihah dan surah pendek, lengkap dengan audio per kata dan per ayat.",
};

export default function LancarPage() {
  return (
    <>
      <PageHeader title="Latihan lancar" subtitle="Ulangi surah pendek yang sama sampai mata tidak tersendat." />
      <LancarView />
    </>
  );
}
