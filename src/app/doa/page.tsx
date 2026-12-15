import type { Metadata } from "next";
import { ReadingCard } from "@/components/ReadingCard";
import { PageHeader } from "@/components/ui";
import { DOA } from "@/data/doa";

export const metadata: Metadata = {
  title: "Doa Harian",
  description:
    "Kumpulan doa harian dengan teks Arab, latin, arti bahasa Indonesia, dan sumber dari Al-Qur'an serta hadits sahih.",
};

export default function DoaPage() {
  return (
    <>
      <PageHeader title="Doa Harian" subtitle="Doa sehari-hari beserta arti dan sumber rujukannya." />

      <nav aria-label="Daftar doa" className="mb-5 rounded-2xl border border-line bg-white p-4">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">Daftar isi</h2>
        <ul className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
          {DOA.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`} className="text-primary hover:underline">
                {d.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-4">
        {DOA.map((d) => (
          <ReadingCard
            key={d.id}
            id={d.id}
            title={d.title}
            arabic={d.arabic}
            latin={d.latin}
            translation={d.translation}
            kind={d.kind}
            source={d.source}
            note={d.note}
          />
        ))}
      </div>
    </>
  );
}
