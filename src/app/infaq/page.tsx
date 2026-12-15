import type { Metadata } from "next";
import { Card, PageHeader, SourceBadge, btnPrimary } from "@/components/ui";
import { DALIL_INFAQ } from "@/data/infaq";
import { INFAQ } from "@/data/site";

export const metadata: Metadata = {
  title: "Infaq",
  description: `Salurkan infaq untuk ${INFAQ.recipient} melalui QRIS. Disertai dalil keutamaan berinfaq dari Al-Qur'an dan hadits.`,
};

export default function InfaqPage() {
  return (
    <>
      <PageHeader
        title="Infaq"
        subtitle={`Salurkan infaq terbaik Anda untuk ${INFAQ.recipient}.`}
      />

      <div className="grid gap-4 lg:grid-cols-[22rem_1fr] lg:items-start">
        {/* QRIS */}
        <Card className="flex flex-col items-center lg:sticky lg:top-20">
          {/* eslint-disable-next-line @next/next/no-img-element -- gambar QR ditampilkan apa adanya agar tetap tajam untuk dipindai */}
          <img
            src={INFAQ.qrisImage}
            alt={`QRIS ${INFAQ.recipient}, NMID ${INFAQ.nmid}`}
            width={568}
            height={800}
            className="w-full max-w-xs rounded-xl border border-line"
          />
          <p className="mt-3 text-center font-semibold">{INFAQ.recipient}</p>
          <p className="text-center text-xs text-muted">NMID: {INFAQ.nmid}</p>
          <a href={INFAQ.qrisImage} download="QRIS-Yayasan-Masjid-Sadar.jpg" className={`${btnPrimary} mt-4 w-full`}>
            Unduh gambar QRIS
          </a>

          <div className="mt-4 w-full rounded-xl bg-mint p-3 text-sm">
            <p className="font-semibold">Cara berinfaq</p>
            <ol className="mt-1 list-decimal space-y-1 pl-5">
              <li>Buka aplikasi bank atau dompet digital yang mendukung QRIS.</li>
              <li>Pindai kode QR di atas. Jika membuka dari HP, unduh gambarnya lalu pilih “unggah dari galeri”.</li>
              <li>
                Pastikan nama penerima <strong>{INFAQ.recipient}</strong>, isi nominal, lalu bayar.
              </li>
            </ol>
          </div>
          <p className="mt-3 text-center text-xs text-muted">
            Infaq langsung masuk ke rekening {INFAQ.recipient}. Aplikasi DZIKIR tidak menerima, menyimpan, atau
            mencatat dana maupun data pembayaran Anda.
          </p>
        </Card>

        {/* Keutamaan berinfaq */}
        <div className="flex flex-col gap-4">
          <Card>
            <h2 className="text-lg font-semibold">Mengapa berinfaq?</h2>
            <p className="mt-2 leading-relaxed">
              Infaq adalah wujud syukur atas rezeki yang Allah titipkan. Harta yang diinfakkan untuk kemakmuran masjid
              membantu terselenggaranya salat berjamaah, kajian ilmu, dan kegiatan sosial bagi umat. Sekecil apa pun
              nominalnya, infaq yang ikhlas tetap bernilai di sisi Allah.
            </p>
          </Card>

          {DALIL_INFAQ.map((d) => (
            <article key={d.source} className="rounded-2xl border border-line bg-white p-5">
              <h2 className="font-semibold">{d.title}</h2>
              <p className="arabic mt-3 text-right" lang="ar">
                {d.arabic}
              </p>
              <p className="translation-text mt-2 leading-relaxed">{d.translation}</p>
              <SourceBadge kind={d.kind} source={d.source} />
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
