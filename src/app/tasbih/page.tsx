import type { Metadata } from "next";
import { TasbihCounter } from "@/components/TasbihCounter";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tasbih Digital",
  description:
    "Tasbih digital gratis untuk menghitung zikir: Subhanallah, Alhamdulillah, Allahu Akbar, istighfar, tahlil, dan shalawat. Target 33, 100, atau kustom.",
};

export default function TasbihPage() {
  return (
    <>
      <PageHeader title="Tasbih Digital" subtitle="Ketuk lingkaran untuk menghitung. Hitungan tersimpan otomatis." />
      <TasbihCounter />
    </>
  );
}
