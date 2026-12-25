import type { Metadata } from "next";
import { UlangView } from "@/components/belajar/UlangView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ulang Bacaan",
  description: "Pengulangan terjadwal untuk huruf dan kata yang sudah dipelajari.",
};

export default function UlangPage() {
  return (
    <>
      <PageHeader title="Ulang" subtitle="Bacaan muncul lagi setelah 1, 3, 7, 14, dan 30 hari agar menempel." />
      <UlangView />
    </>
  );
}
