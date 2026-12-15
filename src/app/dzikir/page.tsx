import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "@/components/icons";
import { PageHeader } from "@/components/ui";
import { CATEGORIES, dzikirByCategory } from "@/data/dzikir";

export const metadata: Metadata = {
  title: "Pustaka Zikir",
  description:
    "Kumpulan zikir pagi, zikir petang, zikir setelah salat, zikir harian, istighfar, dan shalawat lengkap dengan teks Arab, latin, terjemahan, dan sumber.",
};

export default function DzikirLibraryPage() {
  return (
    <>
      <PageHeader
        title="Pustaka Zikir"
        subtitle="Teks Arab, transliterasi latin, terjemahan, jumlah bacaan, dan sumber rujukan."
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <Link
              href={`/dzikir/${c.id}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-5 hover:bg-mint"
            >
              <span>
                <span className="block text-lg font-semibold">{c.title}</span>
                <span className="block text-sm text-muted">{c.description}</span>
                <span className="mt-2 inline-block rounded-full bg-mint px-2 py-0.5 text-xs font-medium text-primary">
                  {dzikirByCategory(c.id).length} bacaan
                </span>
              </span>
              <ChevronRight className="shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 rounded-2xl border border-gold/40 bg-[#fbf6ea] p-4 text-sm text-ink">
        <strong>Catatan:</strong> setiap bacaan disertai sumber (Al-Qur&apos;an atau hadits). Transliterasi latin hanya
        alat bantu; usahakan belajar membaca teks Arab bersama guru yang kompeten.
      </p>
    </>
  );
}
