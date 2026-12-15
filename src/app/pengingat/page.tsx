import type { Metadata } from "next";
import { ReminderSettings } from "@/components/ReminderSettings";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pengingat",
  description: "Atur jadwal pengingat zikir pagi, siang, petang, dan malam.",
};

export default function PengingatPage() {
  return (
    <>
      <PageHeader title="Pengingat" subtitle="Atur kapan DZIKIR mengingatkan Anda untuk berzikir." />
      <ReminderSettings />
    </>
  );
}
