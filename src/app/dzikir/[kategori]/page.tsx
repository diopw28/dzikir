import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "@/components/icons";
import { ReadCounter } from "@/components/ReadCounter";
import { ReadingCard } from "@/components/ReadingCard";
import { PageHeader } from "@/components/ui";
import { CATEGORIES, dzikirByCategory, getCategory, type CategoryId } from "@/data/dzikir";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ kategori: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/dzikir/[kategori]">): Promise<Metadata> {
  const { kategori } = await params;
  const cat = getCategory(kategori);
  if (!cat) return { title: "Kategori tidak ditemukan" };
  return {
    title: cat.title,
    description: `${cat.title}: ${cat.description} Lengkap dengan teks Arab, latin, terjemahan, dan sumber.`,
  };
}

export default async function DzikirCategoryPage({ params }: PageProps<"/dzikir/[kategori]">) {
  const { kategori } = await params;
  const cat = getCategory(kategori);
  if (!cat) notFound();
  const items = dzikirByCategory(cat.id as CategoryId);

  return (
    <>
      <Link href="/dzikir" className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
        <ChevronLeft width={18} height={18} /> Pustaka Zikir
      </Link>
      <PageHeader title={cat.title} subtitle={cat.description} />

      <nav aria-label="Kategori zikir" className="-mx-4 mb-5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        <ul className="flex gap-2">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link
                href={`/dzikir/${c.id}`}
                aria-current={c.id === cat.id ? "page" : undefined}
                className={`block whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-medium ${
                  c.id === cat.id ? "border-primary bg-primary text-white" : "border-line bg-white hover:bg-mint"
                }`}
              >
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <p className="mb-4 text-sm text-muted">
        Ketuk tombol hitung pada setiap bacaan. Setiap ketukan ikut tercatat di statistik harian Anda.
      </p>

      <div className="flex flex-col gap-4">
        {items.map((d, i) => (
          <ReadingCard
            key={d.id}
            id={d.id}
            title={`${i + 1}. ${d.title}`}
            arabic={d.arabic}
            latin={d.latin}
            translation={d.translation}
            kind={d.kind}
            source={d.source}
            note={d.repeatNote}
            meta={`Dibaca ${d.repeat}×`}
            action={<ReadCounter repeat={d.repeat} title={d.title} />}
          />
        ))}
      </div>
    </>
  );
}
