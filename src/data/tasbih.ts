// Pilihan kalimat zikir untuk Tasbih Digital.
// Kalimat-kalimat ini adalah zikir umum yang diajarkan dalam banyak hadits sahih.

export type TasbihOption = {
  id: string;
  latin: string;
  arabic: string;
  meaning: string;
};

export const TASBIH_OPTIONS: TasbihOption[] = [
  {
    id: "subhanallah",
    latin: "Subhanallah",
    arabic: "سُبْحَانَ اللّٰهِ",
    meaning: "Mahasuci Allah",
  },
  {
    id: "alhamdulillah",
    latin: "Alhamdulillah",
    arabic: "اَلْحَمْدُ لِلّٰهِ",
    meaning: "Segala puji bagi Allah",
  },
  {
    id: "allahuakbar",
    latin: "Allahu Akbar",
    arabic: "اَللّٰهُ أَكْبَرُ",
    meaning: "Allah Mahabesar",
  },
  {
    id: "astaghfirullah",
    latin: "Astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللّٰهَ",
    meaning: "Aku memohon ampun kepada Allah",
  },
  {
    id: "tahlil",
    latin: "Laa ilaaha illallah",
    arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ",
    meaning: "Tiada tuhan yang berhak disembah selain Allah",
  },
  {
    id: "shalawat",
    latin: "Allahumma shalli 'alaa Muhammad",
    arabic: "اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
    meaning: "Ya Allah, limpahkanlah shalawat kepada Muhammad",
  },
];

export const DEFAULT_TASBIH_ID = "subhanallah";

export function getTasbihOption(id: string): TasbihOption {
  return TASBIH_OPTIONS.find((o) => o.id === id) ?? TASBIH_OPTIONS[0];
}

/** Nama yang ditampilkan di statistik untuk setiap id hitungan. */
export function countLabel(id: string): string {
  if (id === "bacaan-pustaka") return "Bacaan dari Pustaka Zikir";
  return TASBIH_OPTIONS.find((o) => o.id === id)?.latin ?? id;
}
