// Service worker DZIKIR (PWA).
// - Halaman: ambil dari jaringan dulu, jika offline pakai salinan tersimpan.
// - Aset statis (_next/static, ikon, font): pakai salinan tersimpan, lalu jaringan.
// - Menangani klik notifikasi agar membuka aplikasi.
// Ubah CACHE_VERSION setiap kali logika file ini diubah.

const CACHE_VERSION = "dzikir-v3";
const PRECACHE = [
  "/",
  "/tasbih",
  "/dzikir",
  "/dzikir/pagi",
  "/dzikir/petang",
  "/dzikir/setelah-salat",
  "/dzikir/harian",
  "/dzikir/istighfar",
  "/dzikir/shalawat",
  "/doa",
  "/belajar",
  "/belajar/hijaiyah",
  "/belajar/ulang",
  "/belajar/lancar",
  "/belajar/metode",
  "/belajar/pelajaran/huruf-1",
  "/belajar/pelajaran/huruf-2",
  "/belajar/pelajaran/huruf-3",
  "/belajar/pelajaran/huruf-4",
  "/belajar/pelajaran/huruf-5",
  "/belajar/pelajaran/huruf-6",
  "/belajar/pelajaran/huruf-7",
  "/belajar/pelajaran/huruf-8",
  "/belajar/pelajaran/kasrah-dhammah",
  "/belajar/pelajaran/mad",
  "/belajar/pelajaran/sukun",
  "/belajar/pelajaran/tanwin",
  "/belajar/pelajaran/tasydid",
  "/belajar/pelajaran/alif-lam",
  "/belajar/pelajaran/waqaf",
  "/belajar/pelajaran/kata-1",
  "/belajar/pelajaran/kata-2",
  "/belajar/pelajaran/kata-3",
  "/belajar/pelajaran/kata-4",
  "/belajar/pelajaran/kata-5",
  "/infaq",
  "/images/qris-masjid-sadar.jpg",
  "/statistik",
  "/pengingat",
  "/pengaturan",
  "/icons/icon-192.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isStatic =
    url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || /\.(woff2?|png|svg|jpe?g)$/.test(url.pathname);

  if (isStatic) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("/"))),
    );
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      return self.clients.openWindow("/");
    }),
  );
});
