import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PelajaranView } from "@/components/belajar/PelajaranView";
import { ChevronLeft } from "@/components/icons";
import { PageHeader } from "@/components/ui";
import { SEMUA_PELAJARAN, getPelajaran } from "@/data/belajar";

export async function generateStaticParams() {
  return SEMUA_PELAJARAN.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/belajar/pelajaran/[slug]">): Promise<Metadata> {
  const p = getPelajaran((await params).slug);
  if (!p) return { title: "Pelajaran tidak ditemukan" };
  return { title: p.judul, description: `Belajar membaca Al-Qur'an: ${p.judul}. ${p.ringkas}.` };
}

export default async function PelajaranPage({ params }: PageProps<"/belajar/pelajaran/[slug]">) {
  const { slug } = await params;
  const p = getPelajaran(slug);
  if (!p) notFound();
  return (
    <>
      <Link href="/belajar" className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
        <ChevronLeft width={18} height={18} /> Semua langkah
      </Link>
      <PageHeader title={`${SEMUA_PELAJARAN.indexOf(p) + 1}. ${p.judul}`} subtitle={p.ringkas} />
      <PelajaranView key={slug} slug={slug} />
    </>
  );
}
