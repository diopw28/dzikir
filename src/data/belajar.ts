// KONTEN "Belajar Al-Qur'an" — Metode BACA (Bentuk · Ayat · Campur · Angsur).
// Kata latihan & teks surah ada di belajar-teks.ts (dibuat otomatis dari teks Al-Qur'an).
import { KATA, type Butir } from "./belajar-teks";

export type { Butir };

export type Huruf = {
  id: string;
  ar: string;
  nama: string;
  /** Bunyi saat berharakat fathah. */
  latin: string;
  /** Konsonan saja, untuk membentuk suku kata i/u. */
  k: string;
  makhraj: string;
  /** false = tidak menyambung ke huruf sesudahnya. */
  sambung: boolean;
  /** Kata contoh (diambil dari KATA). */
  contoh: string;
  keluarga: string;
};

const h = (
  id: string,
  ar: string,
  nama: string,
  k: string,
  keluarga: string,
  contoh: string,
  makhraj: string,
  sambung = true,
): Huruf => ({ id, ar, nama, k, latin: `${k}a`, keluarga, contoh, makhraj, sambung });

export const HURUF: Huruf[] = [
  h("alif", "ا", "Alif / Hamzah", "", "tegak", "أَمَرَ", "Hamzah keluar dari pangkal tenggorokan (paling dalam).", false),
  h("ba", "ب", "Ba", "b", "perahu", "كَتَبَ", "Kedua bibir dirapatkan."),
  h("ta", "ت", "Ta", "t", "perahu", "تَرَكَ", "Ujung lidah menempel ke pangkal gigi seri atas."),
  h("tsa", "ث", "Tsa", "ts", "perahu", "ثُمَّ", "Ujung lidah menyentuh ujung gigi seri atas, angin keluar halus."),
  h("jim", "ج", "Jim", "j", "perut", "جَعَلَ", "Tengah lidah menekan langit-langit."),
  h("hha", "ح", "Ḥa", "ḥ", "perut", "حَسَدَ", "Tengah tenggorokan, hembusan bersih tanpa serak."),
  h("kha", "خ", "Kha", "kh", "perut", "خَلَقَ", "Ujung tenggorokan (dekat mulut), agak serak."),
  h("dal", "د", "Dal", "d", "lengkung", "دَخَلَ", "Ujung lidah menempel ke pangkal gigi seri atas, lebih kuat dari Ta.", false),
  h("dzal", "ذ", "Dzal", "dz", "lengkung", "ذَهَبَ", "Ujung lidah menyentuh ujung gigi seri atas, bersuara.", false),
  h("ra", "ر", "Ra", "r", "ekor", "أَرَادَ", "Ujung lidah ke gusi atas, bergetar ringan.", false),
  h("zai", "ز", "Zai", "z", "ekor", "نَزَلَ", "Ujung lidah dekat gigi seri bawah, berdesis dan bersuara.", false),
  h("sin", "س", "Sin", "s", "gerigi", "كَسَبَ", "Ujung lidah dekat gigi seri bawah, desis tipis."),
  h("syin", "ش", "Syin", "sy", "gerigi", "شَكَرَ", "Tengah lidah mendekat ke langit-langit, angin menyebar."),
  h("shad", "ص", "Shad", "sh", "oval", "صَبَرَ", "Seperti Sin, tetapi pangkal lidah terangkat sehingga tebal."),
  h("dhad", "ض", "Dhad", "dh", "oval", "ضَرَبَ", "Sisi lidah menekan geraham atas, bunyinya tebal."),
  h("tha", "ط", "Tha", "th", "tiang", "طَبَعَ", "Seperti Ta, tetapi pangkal lidah terangkat sehingga tebal."),
  h("zha", "ظ", "Zha", "zh", "tiang", "ظَلَمَ", "Seperti Dzal, tetapi pangkal lidah terangkat sehingga tebal."),
  h("ain", "ع", "'Ain", "'", "mulut", "عَمِلَ", "Tengah tenggorokan, ditekan halus."),
  h("ghain", "غ", "Ghain", "gh", "mulut", "بَلَغَ", "Ujung tenggorokan (dekat mulut), seperti berkumur halus."),
  h("fa", "ف", "Fa", "f", "kepala", "كَفَرَ", "Bibir bawah bagian dalam menyentuh ujung gigi seri atas."),
  h("qaf", "ق", "Qaf", "q", "kepala", "قَالَ", "Pangkal lidah menekan langit-langit lunak, bunyinya tebal."),
  h("kaf", "ك", "Kaf", "k", "tongkat", "كَانَ", "Pangkal lidah, sedikit lebih depan dari Qaf, bunyinya tipis."),
  h("lam", "ل", "Lam", "l", "tongkat", "لَنَا", "Ujung dan tepi lidah menempel ke gusi gigi atas."),
  h("mim", "م", "Mim", "m", "bulat", "مَاذَا", "Kedua bibir rapat, suara berdengung lewat hidung."),
  h("nun", "ن", "Nun", "n", "perahu", "نَزَلَ", "Ujung lidah ke gusi atas, berdengung lewat hidung."),
  h("waw", "و", "Waw", "w", "bulat", "وَجَدَ", "Kedua bibir membulat maju.", false),
  h("ha", "ه", "Ha", "h", "bulat", "هُوَ", "Pangkal tenggorokan, hembusan ringan."),
  h("ya", "ي", "Ya", "y", "perahu", "يَوْمَ", "Tengah lidah mendekat ke langit-langit."),
];

const HAMZAH: Record<string, string> = { "\u064e": "أ", "\u064f": "أ", "\u0650": "إ" };
const VOKAL: Record<string, string> = { "\u064e": "a", "\u0650": "i", "\u064f": "u" };

export function sukuKata(x: Huruf, harakat = "\u064e"): Butir {
  const dasar = x.id === "alif" ? HAMZAH[harakat] : x.ar;
  return { id: `h:${x.id}${VOKAL[harakat]}`, ar: dasar + harakat, latin: x.k + VOKAL[harakat] };
}

/** Bentuk sendiri, awal, tengah, akhir. U+200D memaksa bentuk sambung. */
export function bentukHuruf(x: Huruf) {
  const j = "\u200d";
  return [
    { label: "Sendiri", ar: x.ar },
    { label: "Awal", ar: x.sambung ? x.ar + j : x.ar },
    { label: "Tengah", ar: x.sambung ? j + x.ar + j : j + x.ar },
    { label: "Akhir", ar: j + x.ar },
  ];
}

const cari = (id: string) => HURUF.find((x) => x.id === id)!;
const I = "\u0650";
const U = "\u064f";

export type Tahap = "huruf" | "harakat" | "aturan" | "kata";

export type Pelajaran = {
  slug: string;
  tahap: Tahap;
  judul: string;
  ringkas: string;
  /** Kunci ingatan / aturan singkat. */
  kunci: string[];
  huruf: Huruf[];
  suku: Butir[];
  kata: Butir[];
};

function pel(
  slug: string,
  tahap: Tahap,
  judul: string,
  ringkas: string,
  kunci: string[],
  huruf: string[] = [],
  suku: Butir[] = [],
): Pelajaran {
  const hs = huruf.map(cari);
  return { slug, tahap, judul, ringkas, kunci, huruf: hs, suku: hs.length ? hs.map((x) => sukuKata(x)) : suku, kata: KATA[slug] };
}

const s = (id: string, v: string) => sukuKata(cari(id), v);

export const PELAJARAN: Pelajaran[] = [
  pel("huruf-1", "huruf", "Perahu bertitik", "Alif, Ba, Ta, Tsa", [
    "Ba, Ta, dan Tsa memakai rangka yang sama. Bedakan dari titiknya: satu di bawah = Ba, dua di atas = Ta, tiga di atas = Tsa.",
    "Garis miring di atas huruf (fathah) berbunyi \"a\".",
    "Alif polos setelah fathah membuat bunyi \"a\" dipanjangkan dua ketukan: تَا = taa.",
  ], ["alif", "ba", "ta", "tsa"]),
  pel("huruf-2", "huruf", "Saudara perahu dan tongkat", "Nun, Ya, Lam, Kaf", [
    "Di awal dan tengah kata, Nun dan Ya berubah menjadi satu gigi, sama seperti Ba, Ta, Tsa. Nun: satu titik di atas. Ya: dua titik di bawah.",
    "Lam adalah tongkat tinggi. Kaf adalah tongkat dengan lengan miring atau tanda kecil di dalamnya.",
    "Lam yang bertemu Alif menyatu menjadi لَا (laa).",
  ], ["nun", "ya", "lam", "kaf"]),
  pel("huruf-3", "huruf", "Bulatan", "Mim, Waw, Ha", [
    "Mim: bulatan kecil. Waw: bulatan berekor. Ha: bulatan yang paling banyak berubah bentuk saat disambung (هـ ـهـ ـه).",
    "Waw tidak pernah menyambung ke huruf sesudahnya.",
  ], ["mim", "waw", "ha"]),
  pel("huruf-4", "huruf", "Yang tidak menggandeng", "Dal, Dzal, Ra, Zai", [
    "Empat huruf ini, bersama Alif dan Waw, tidak menyambung ke kiri. Kalau melihatnya di tengah kata, huruf berikutnya mulai dari bentuk awal lagi.",
    "Dal dan Dzal duduk di atas garis dan bersudut. Ra dan Zai meluncur turun ke bawah garis.",
  ], ["dal", "dzal", "ra", "zai"]),
  pel("huruf-5", "huruf", "Perut besar", "Jim, Ḥa, Kha", [
    "Rangkanya sama. Titik di dalam perut = Jim, tanpa titik = Ḥa, titik di atas = Kha.",
    "Ḥa (ḥ, titik bawah) dari tengah tenggorokan dan bersih. Jangan tertukar dengan Ha (ه) yang ringan.",
  ], ["jim", "hha", "kha"]),
  pel("huruf-6", "huruf", "Gerigi dan oval", "Sin, Syin, Shad, Dhad", [
    "Tiga gerigi tanpa titik = Sin, dengan tiga titik = Syin.",
    "Oval diikuti satu gigi kecil = Shad, ditambah satu titik = Dhad. Keduanya huruf tebal: bunyi \"a\"-nya condong ke \"o\".",
  ], ["sin", "syin", "shad", "dhad"]),
  pel("huruf-7", "huruf", "Mulut dan kepala", "'Ain, Ghain, Fa, Qaf", [
    "'Ain seperti mulut terbuka. Di tengah kata, kepalanya menjadi segitiga kecil tertutup. Tambah satu titik = Ghain.",
    "Kepala bulat dengan satu titik = Fa, dua titik = Qaf.",
  ], ["ain", "ghain", "fa", "qaf"]),
  pel("huruf-8", "huruf", "Oval bertiang", "Tha, Zha", [
    "Oval dengan tiang tegak = Tha, ditambah satu titik = Zha. Keduanya huruf tebal.",
    "Setelah langkah ini, semua huruf hijaiyah sudah Anda kenal.",
  ], ["tha", "zha"]),
  pel("kasrah-dhammah", "harakat", "Bunyi i dan u", "Kasrah dan dhammah", [
    "Garis di bawah huruf (kasrah) berbunyi \"i\". Tanda seperti waw kecil di atas (dhammah) berbunyi \"u\".",
    "Hurufnya sudah Anda kenal, jadi cukup perhatikan letak tandanya: atas miring = a, bawah = i, atas melingkar = u.",
  ], [], [s("ba", I), s("ba", U), s("ta", I), s("sin", U), s("ra", I), s("ra", U), s("ain", I), s("kaf", U), s("mim", I), s("nun", U), s("hha", I), s("qaf", U)]),
  pel("mad", "harakat", "Bunyi panjang", "Aa, ii, uu: dua ketukan", [
    "Tiga pasangan panjang: fathah + Alif = aa, kasrah + Ya = ii, dhammah + Waw = uu.",
    "Di mushaf ada bentuk kecilnya: alif kecil berdiri (ـٰ) = aa, ya kecil (ۦ) = ii, waw kecil (ۥ) = uu.",
    "Alif di ujung كَانُواْ tidak dibaca. Itu hanya penanda tulisan.",
  ], [], [
    { id: "s:baa", ar: "بَا", latin: "baa" }, { id: "s:bii", ar: "بِي", latin: "bii" }, { id: "s:buu", ar: "بُو", latin: "buu" },
    { id: "s:nuu", ar: "نُو", latin: "nuu" }, { id: "s:rii", ar: "رِي", latin: "rii" }, { id: "s:haa", ar: "هَا", latin: "haa" },
  ]),
  pel("sukun", "harakat", "Huruf mati", "Sukun, ai, au, dan pantulan", [
    "Lingkaran kecil di atas huruf (sukun) berarti huruf mati. Tempelkan ke bunyi sebelumnya: قُ + لْ = qul.",
    "Fathah + Ya mati = \"ai\", fathah + Waw mati = \"au\".",
    "Lima huruf ب ج د ط ق dipantulkan ringan saat mati (qalqalah), misalnya قَدْ.",
  ], [], [
    { id: "s:ab", ar: "أَبْ", latin: "ab" }, { id: "s:man", ar: "مَنْ", latin: "man" }, { id: "s:lam", ar: "لَمْ", latin: "lam" },
    { id: "s:kai", ar: "كَيْ", latin: "kai" }, { id: "s:lau", ar: "لَوْ", latin: "lau" },
  ]),
  pel("tanwin", "harakat", "Bunyi an, in, un", "Tanwin", [
    "Tanda yang digandakan berakhir dengan bunyi \"n\": dua fathah = an, dua kasrah = in, dua dhammah = un.",
    "Saat disambung ke kata berikutnya, bunyi n kadang berubah atau berdengung. Itu dipelajari di ilmu tajwid bersama guru.",
  ], [], [
    { id: "s:ban", ar: "بًا", latin: "ban" }, { id: "s:bin", ar: "بٍ", latin: "bin" }, { id: "s:bun", ar: "بٌ", latin: "bun" },
  ]),
  pel("tasydid", "aturan", "Huruf dobel", "Tasydid", [
    "Tanda seperti huruf w kecil (ـّ) berarti huruf dibaca dua kali: mati dulu, lalu hidup. رَبِّ = rab + bi.",
    "Nun dan Mim bertasydid ditahan dengan dengung sekitar dua ketukan, misalnya إِنَّ dan ثُمَّ.",
  ], [], [
    { id: "s:abba", ar: "أَبَّ", latin: "abba" }, { id: "s:anna", ar: "أَنَّ", latin: "anna" }, { id: "s:amma", ar: "أَمَّ", latin: "amma" },
    { id: "s:ayya", ar: "أَيَّ", latin: "ayya" },
  ]),
  pel("alif-lam", "aturan", "Alif Lam (al-)", "Kapan Lam dibaca", [
    "Lam bersukun = Lam dibaca jelas: الْقَمَرُ = al-qamaru.",
    "Huruf setelah Lam bertasydid = Lam tidak dibaca, langsung ke huruf itu: الشَّمْسُ = asy-syamsu.",
    "Bila didahului kata lain, Alif di awal tidak dibaca. Contohnya bismi + allaahi menjadi bismillaahi.",
  ]),
  pel("waqaf", "aturan", "Cara berhenti", "Bunyi di akhir ayat", [
    "Saat berhenti, harakat akhir dimatikan: أَحَدٌ dibaca aḥad.",
    "Tanwin fathah (an) menjadi aa: تَوَّابًا dibaca tawwaabaa.",
    "Ta marbuthah (ة) menjadi h: الْقَارِعَةُ dibaca al-qaari'ah.",
  ]),
];

const RINGKAS_KATA = ["Kata 1–10", "Kata 11–20", "Kata 21–30", "Kata 31–40", "Kata 41–50"];
export const KATA_TERSERING: Pelajaran[] = RINGKAS_KATA.map((r, i) =>
  pel(`kata-${i + 1}`, "kata", `Kata tersering ${i + 1}`, r, [
    "Kenali kata ini sekali lihat, tanpa mengeja. Begitu hafal bentuknya, mata Anda melompat lebih cepat di setiap halaman mushaf.",
  ]),
);

export const SEMUA_PELAJARAN = [...PELAJARAN, ...KATA_TERSERING];
export const getPelajaran = (slug: string) => SEMUA_PELAJARAN.find((p) => p.slug === slug);

/** Kunci soal waqaf selalu "saat berhenti". */
export const isWaqaf = (b: Butir) => b.id.startsWith("w:");

export function butirPelajaran(p: Pelajaran): Butir[] {
  return [...p.suku, ...p.kata];
}

/** Semua butir unik, untuk pengulangan. */
export const SEMUA_BUTIR: Map<string, Butir> = new Map(
  SEMUA_PELAJARAN.flatMap(butirPelajaran).map((b) => [b.id, b]),
);

const KEL = new Map(HURUF.map((x) => [x.id, x.keluarga]));
/** Keluarga bentuk untuk butir suku kata ("h:ba" + vokal). */
export function keluargaButir(b: Butir): string | undefined {
  return b.id.startsWith("h:") ? KEL.get(b.id.slice(2, -1)) : undefined;
}
