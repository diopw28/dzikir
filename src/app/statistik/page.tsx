import type { Metadata } from "next";
import { StatsView } from "@/components/StatsView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Statistik",
  description: "Pantau jumlah zikir harian, mingguan, dan bulanan Anda.",
  robots: { index: false },
};

export default function StatistikPage() {
  return (
    <>
      <PageHeader title="Statistik" subtitle="Semua data dihitung berdasarkan tanggal WIB (Asia/Jakarta)." />
      <StatsView />
    </>
  );
}
