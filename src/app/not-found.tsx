import Link from "next/link";
import { btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="arabic text-primary" lang="ar">
        سُبْحَانَ اللَّهِ
      </p>
      <h1 className="mt-2 text-2xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-muted">Halaman yang Anda cari tidak tersedia.</p>
      <Link href="/" className={`${btnPrimary} mt-6`}>
        Kembali ke Beranda
      </Link>
    </div>
  );
}
