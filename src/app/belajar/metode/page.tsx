import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageHeader, btnPrimary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Metode BACA",
  description:
    "Metode BACA (Bentuk, Ayat, Campur, Angsur): cara belajar membaca Al-Qur'an yang menggabungkan metode Indonesia dengan pengulangan terjadwal.",
};

const UNSUR = [
  {
    huruf: "B",
    nama: "Bentuk",
    isi: "Huruf dipelajari per keluarga rangka, bukan urut abjad. Ba, Ta, Tsa, Nun, dan Ya satu rangka saat disambung, jadi yang perlu diingat tinggal titiknya.",
  },
  {
    huruf: "A",
    nama: "Ayat",
    isi: "Kata latihannya diambil dari Al-Qur'an sejak langkah pertama. Setelah itu ada 50 bentuk kata yang paling sering muncul, sekitar 24% dari seluruh kata di mushaf.",
  },
  {
    huruf: "C",
    nama: "Campur",
    isi: "Kuis mencampur huruf baru dengan yang lama dan memilih pengecoh yang mirip. Anda menebak dulu, baru melihat jawaban.",
  },
  {
    huruf: "A",
    nama: "Angsur",
    isi: "Bacaan yang benar muncul lagi setelah 1, 3, 7, 14, lalu 30 hari. Yang salah kembali besok.",
  },
];

const DASAR = [
  {
    klaim: "Metode Iqra unggul dalam cepatnya membentuk kemampuan dasar baca. Karena itu di sini huruf langsung dibaca bunyinya, tanpa dieja.",
    sumber: "Kajian literatur Iqra, Tilawati, dan Ummi (Pendas, 2025)",
    url: "https://journal.unpas.ac.id/index.php/pendas/article/download/30640/14715/112409",
  },
  {
    klaim: "Al-Barqy (1965) memakai kata kunci yang mudah diingat supaya murid bisa mengingat kembali sendiri. Di sini perannya diganti nama rangka seperti \"perahu\" dan \"perut\".",
    sumber: "Tujuh metode belajar membaca Al-Qur'an (detikJabar, 2022)",
    url: "https://www.detik.com/jabar/berita/d-6315198/7-",
  },
  {
    klaim: "Menguji diri dan memberi jeda antar latihan termasuk teknik belajar yang paling efektif dari sepuluh teknik yang dibandingkan.",
    sumber: "Donoghue & Hattie, meta-analisis 242 studi (2021)",
    url: "https://www.doi.org/10.3389/feduc.2021.581216",
  },
  {
    klaim: "Membaca ulang teks yang sama meningkatkan kelancaran membaca. Penelitiannya pada anak usia sekolah, bukan khusus bacaan Al-Qur'an.",
    sumber: "Therrien, meta-analisis repeated reading (2004)",
    url: "https://apps.asha.org/EvidenceMaps/Articles/ArticleSummary/903ec865-92fd-4ca5-9cea-8534b161420a",
  },
];

export default function MetodePage() {
  return (
    <>
      <PageHeader title="Metode BACA" subtitle="Bentuk, Ayat, Campur, Angsur" />
      <div className="flex flex-col gap-4">
        <Card>
          <ol className="grid gap-5 sm:grid-cols-2">
            {UNSUR.map((u) => (
              <li key={u.nama} className="flex gap-4">
                <span aria-hidden="true" className="text-4xl font-semibold leading-none text-primary">
                  {u.huruf}
                </span>
                <div>
                  <h2 className="font-semibold">{u.nama}</h2>
                  <p className="mt-1 text-sm">{u.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
        <Card>
          <h2 className="font-semibold">Jadwal yang disarankan</h2>
          <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5">
            <li>Tiga menit: kerjakan bacaan di tab Ulang.</li>
            <li>Lima menit: satu langkah baru, baca keras-keras, lalu kuis.</li>
            <li>Dua menit: dengarkan dan tirukan satu surah pendek.</li>
          </ol>
          <p className="mt-3 text-sm text-muted">
            Dengan satu langkah sehari, 20 langkah selesai dalam sekitar tiga minggu. Lebih lambat tidak apa-apa. Rutin
            setiap hari lebih penting daripada lama sekali duduk.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold">Tetap perlu guru</h2>
          <p className="mt-1">
            Aplikasi ini tidak bisa mendengar dan membetulkan bacaan Anda. Setorkan bacaan ke ustadz atau guru ngaji,
            minimal sekali seminggu, terutama untuk makhraj dan tajwid.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold">Dari mana asalnya</h2>
          <p className="mt-1 text-sm">
            BACA adalah racikan baru untuk aplikasi ini. Gabungannya belum pernah diteliti, tetapi bahan-bahannya punya
            dasar:
          </p>
          <ul className="mt-3 flex flex-col gap-3 text-sm">
            {DASAR.map((d) => (
              <li key={d.url}>
                {d.klaim}{" "}
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">
                  {d.sumber}
                </a>
              </li>
            ))}
          </ul>
        </Card>
        <Link href="/belajar" className={btnPrimary}>
          Mulai belajar
        </Link>
      </div>
    </>
  );
}
