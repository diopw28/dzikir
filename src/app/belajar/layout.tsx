import { SubNav } from "@/components/belajar/SubNav";

export default function BelajarLayout({ children }: LayoutProps<"/belajar">) {
  return (
    <>
      <SubNav />
      {children}
      <p className="mt-6 text-xs text-muted">
        Audio kata dan ayat diputar dari server quran.com dan everyayah.com (Syaikh Al-Husary), jadi perlu internet.
        Kemajuan belajar hanya tersimpan di perangkat Anda.
      </p>
    </>
  );
}
