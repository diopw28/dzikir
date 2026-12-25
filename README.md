# DZIKIR — Ingat Allah, Setiap Waktu

Aplikasi web (PWA) pengingat zikir harian yang **gratis, tanpa iklan, dan tanpa akun**.
Versi 1.0 (MVP): Beranda, Tasbih Digital, Pustaka Zikir, Doa Harian, Belajar Al-Qur'an, Statistik, Pengingat, Pengaturan.
Semua data tersimpan di **LocalStorage** browser pengguna — tidak ada server/database yang dibutuhkan.

Teknologi: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · tanpa API berbayar.

---

## 1. Struktur folder

```
dzikir/
├─ public/
│  ├─ icons/               ← ikon PWA (icon.svg + PNG hasil generate)
│  └─ sw.js                ← service worker (offline + klik notifikasi)
├─ scripts/
│  └─ generate-icons.mjs   ← membuat ulang ikon PNG dari icon.svg
├─ src/
│  ├─ app/                 ← setiap folder = satu halaman (route)
│  │  ├─ layout.tsx        ← kerangka semua halaman (font, header, navigasi bawah)
│  │  ├─ page.tsx          ← Beranda  (/)
│  │  ├─ tasbih/           ← /tasbih
│  │  ├─ dzikir/           ← /dzikir dan /dzikir/[kategori]
│  │  ├─ doa/              ← /doa
│  │  ├─ belajar/          ← /belajar (langkah, hijaiyah, ulang, lancar, metode, pelajaran)
│  │  ├─ pengingat/        ← /pengingat
│  │  ├─ statistik/        ← /statistik
│  │  ├─ pengaturan/       ← /pengaturan
│  │  ├─ manifest.ts       ← manifest PWA
│  │  ├─ sitemap.ts, robots.ts  ← SEO
│  │  └─ globals.css       ← warna brand & gaya dasar
│  ├─ components/          ← komponen tampilan (TasbihCounter, StatsView, dll.)
│  ├─ data/                ← KONTEN: zikir, doa, pilihan tasbih, pengingat harian
│  └─ lib/
│     ├─ storage.ts        ← semua baca/tulis LocalStorage (satu kunci: "dzikir:v1")
│     ├─ date.ts           ← tanggal berdasarkan WIB (Asia/Jakarta)
│     ├─ notifications.ts  ← izin & tampilan notifikasi
│     └─ useToday.ts       ← hook tanggal/jam yang otomatis berganti hari
└─ package.json
```

**Ingin menambah/mengubah zikir atau doa?** Cukup edit `src/data/dzikir.ts` atau `src/data/doa.ts`.
Setiap bacaan wajib punya `source` (sumber) dan `kind` (`"quran"` atau `"hadits"`).

**Belajar Al-Qur'an:** materi ada di `src/data/belajar.ts`, sedangkan `src/data/belajar-teks.ts` (kata & teks surah)
dibuat otomatis dari teks Al-Qur'an, jadi jangan diketik ulang manual. Jadwal pengulangan ada di `src/lib/belajar.ts`.
Audio diputar dari `audio.qurancdn.com` dan `everyayah.com` (butuh internet, tidak disimpan offline).

---

## 2. Instalasi (sekali saja)

1. Pasang **Node.js versi 20 atau lebih baru** dari https://nodejs.org (pilih versi LTS).
   Cek dengan `node -v`.
2. Buka terminal (PowerShell) di folder `dzikir`, lalu pasang semua paket:

```powershell
npm install
```

`npm install` membaca `package.json` lalu mengunduh semua library yang diperlukan ke folder `node_modules`.

---

## 3. Menjalankan di komputer (development)

```powershell
npm run dev
```

Buka http://localhost:3000. Setiap kali file disimpan, halaman otomatis diperbarui.
Tekan `Ctrl + C` di terminal untuk berhenti.

Untuk mencoba versi produksi (termasuk service worker/PWA):

```powershell
npm run build
```

```powershell
npm run start
```

`build` mengecek TypeScript & membuat versi optimal; `start` menjalankan hasil build itu.

Perintah lain yang berguna:

| Perintah | Fungsi |
| --- | --- |
| `npm run lint` | Mengecek kesalahan umum pada kode |
| `node scripts/generate-icons.mjs` | Membuat ulang ikon PNG setelah `public/icons/icon.svg` diubah |

**Mencoba di HP dalam satu Wi-Fi:** jalankan `npm run dev`, lalu buka `http://<IP-komputer>:3000` di HP.
Catatan: notifikasi & instalasi PWA di HP butuh HTTPS, jadi uji fitur itu setelah deploy ke Vercel.

---

## 4. Deploy gratis ke Vercel

1. Buat akun gratis di https://github.com dan https://vercel.com (masuk ke Vercel memakai akun GitHub).
2. Unggah folder `dzikir` ke repository GitHub baru:

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "DZIKIR v1.0"
```

   Lalu buat repository kosong di GitHub dan ikuti petunjuk "push an existing repository" yang ditampilkan GitHub.
3. Di Vercel: **Add New → Project → Import** repository tersebut. Framework otomatis terdeteksi sebagai Next.js.
4. (Disarankan) Di **Settings → Environment Variables**, tambahkan
   `NEXT_PUBLIC_SITE_URL` = alamat situs Anda (mis. `https://dzikir.vercel.app`) agar sitemap & SEO benar.
5. Klik **Deploy**. Setiap `git push` berikutnya akan otomatis ter-deploy ulang.

Paket gratis Vercel (Hobby) cukup untuk MVP ini karena tidak ada server/database.

---

## 5. Checklist pengujian MVP

Uji di **Chrome desktop**, **Chrome Android**, dan **Safari iPhone**.

- [ ] Beranda tampil rapi di HP & desktop; salam sesuai waktu (WIB)
- [ ] Tasbih: ketuk lingkaran → angka bertambah, lingkaran progres bergerak
- [ ] Tasbih: ganti zikir → hitungan masing-masing zikir terpisah
- [ ] Tasbih: target 33, 100, dan "Lainnya" (mis. 7) berfungsi; input tidak valid ditolak
- [ ] Tasbih: saat target tercapai muncul "Target tercapai" (+ getaran di Android)
- [ ] Reset: muncul dialog konfirmasi; "Batal" tidak mengubah apa pun; "Ya, reset" mengembalikan ke 0
- [ ] Muat ulang halaman (refresh) → hitungan & pilihan tetap tersimpan
- [ ] Pustaka Zikir: 6 kategori terbuka; tombol hitung per bacaan berfungsi dan menambah total harian
- [ ] Doa Harian: daftar isi melompat ke doa yang dipilih; sumber tampil di setiap doa
- [ ] Belajar: kuis satu langkah selesai → nilai tersimpan setelah refresh, bacaan muncul di tab Ulang besoknya
- [ ] Belajar: audio kata & ayat berbunyi; suara suku kata muncul bila HP punya suara Arab
- [ ] Statistik: total hari ini, 7 hari, 30 hari, beruntun, rincian, riwayat, rekap bulanan benar
- [ ] Statistik: ubah target pribadi → progres ikut berubah
- [ ] Pengingat: ubah jam/aktif/pesan, tambah & hapus pengingat → tersimpan setelah refresh
- [ ] Pengingat: "Izinkan notifikasi" → "Kirim notifikasi uji" memunculkan notifikasi
- [ ] Pengingat: atur jam 2 menit dari sekarang, biarkan aplikasi terbuka → notifikasi muncul
- [ ] Pengaturan: ukuran huruf Arab & sembunyikan latin/terjemahan berlaku di Pustaka Zikir/Doa
- [ ] Pengaturan: unduh cadangan, pulihkan dari cadangan, hapus semua data (dengan konfirmasi)
- [ ] PWA: setelah deploy, aplikasi bisa dipasang (Android: menu → Pasang aplikasi; iPhone: Bagikan → Tambah ke Layar Utama)
- [ ] PWA: setelah dibuka sekali, matikan internet → halaman tetap bisa dibuka
- [ ] Navigasi bawah (HP) dan atas (desktop) menuju halaman yang benar; halaman salah → "Halaman tidak ditemukan"

---

## 6. Batasan versi 1.0 (penting dipahami)

- **Pengingat hanya muncul selama DZIKIR terbuka** (boleh di latar belakang). Jika browser/aplikasi ditutup
  sepenuhnya, pengingat tidak muncul. Ini dijelaskan juga di halaman Pengingat.
  Notifikasi saat aplikasi tertutup butuh **Web Push** + server (rencana versi 3.0).
- Di iPhone, notifikasi web hanya tersedia untuk PWA yang sudah **ditambahkan ke Layar Utama** (iOS 16.4+).
- Getaran (vibration) tidak didukung Safari/iPhone.
- Data hanya ada di satu browser/perangkat. Menghapus data browser = data hilang. Gunakan "Unduh cadangan".
  Sinkronisasi antarperangkat direncanakan di versi 2.0 (Supabase).

---

## 7. Konten keagamaan

- Semua teks zikir & doa memiliki sumber (Al-Qur'an / hadits) dan dibedakan dengan label.
- **Sebelum rilis publik, mintalah ustadz atau ahli yang kompeten memeriksa ulang** teks Arab, transliterasi,
  terjemahan, dan nomor hadits di `src/data/`. Penomoran hadits mengikuti penomoran yang umum dipakai
  (mis. Fu'ad Abdul Baqi untuk Shahih Muslim); edisi kitab yang berbeda bisa memakai nomor berbeda.
- Jangan menambahkan keutamaan (fadhilah) tanpa dalil yang jelas.

---

## 8. Menyiapkan versi Android & iOS (nanti, setelah web stabil)

**Langkah 1 — PWA (sudah siap, gratis):** pengguna dapat memasang DZIKIR langsung dari browser.

**Langkah 2 — Android di Play Store (opsi termurah): Trusted Web Activity**
- Gunakan https://www.pwabuilder.com → masukkan URL Vercel Anda → "Package for stores" → Android.
- Hasilnya file `.aab` yang bisa diunggah ke Google Play Console (biaya pendaftaran sekali bayar ±US$25).

**Langkah 3 — Capacitor (Android & iOS native, untuk notifikasi lokal yang tetap jalan saat aplikasi tertutup)**
1. Ubah aplikasi menjadi ekspor statis: di `next.config.ts` tambahkan `output: "export"`
   (hapus bagian `headers()` karena tidak didukung ekspor statis), lalu `npm run build` → hasil di folder `out/`.
2. Pasang Capacitor:
   ```powershell
   npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
   ```
   ```powershell
   npx cap init DZIKIR id.dzikir.app --web-dir out
   ```
   ```powershell
   npx cap add android
   ```
3. Tambahkan plugin `@capacitor/local-notifications` untuk menjadwalkan pengingat yang tetap muncul walau
   aplikasi ditutup, lalu ganti pemanggilan di `src/lib/notifications.ts` dengan plugin tersebut saat berjalan di Capacitor.
4. Buka di Android Studio: `npx cap open android` → Build → Generate Signed Bundle.
5. **iOS** membutuhkan komputer **Mac + Xcode** dan akun Apple Developer (±US$99/tahun):
   `npx cap add ios` lalu `npx cap open ios`.

---

## 9. Peta jalan

| Versi | Fokus |
| --- | --- |
| 1.0 | ✅ Prototipe fungsional (repo ini) |
| 2.0 | Akun & sinkronisasi cloud (Supabase) |
| 3.0 | Web push, jadwal lanjutan, audio zikir |
| 4.0 | Aplikasi Android & iOS |
| 5.0 | Fitur komunitas |
