// Pengingat harian di Beranda. Ayat Al-Qur'an dan hadits dipisahkan dengan `kind`.

import type { SourceKind } from "./dzikir";

export type Renungan = {
  arabic: string;
  translation: string;
  kind: SourceKind;
  source: string;
};

export const RENUNGAN: Renungan[] = [
  {
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    translation: "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",
    kind: "quran",
    source: "QS. Ar-Ra'd [13]: 28",
  },
  {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
    translation: "Maka ingatlah kepada-Ku, niscaya Aku ingat kepadamu. Bersyukurlah kepada-Ku dan janganlah kamu ingkar.",
    kind: "quran",
    source: "QS. Al-Baqarah [2]: 152",
  },
  {
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا",
    translation: "Wahai orang-orang yang beriman, ingatlah Allah dengan zikir yang sebanyak-banyaknya.",
    kind: "quran",
    source: "QS. Al-Ahzab [33]: 41",
  },
  {
    arabic: "وَاذْكُرْ رَبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً وَدُونَ الْجَهْرِ مِنَ الْقَوْلِ بِالْغُدُوِّ وَالْآصَالِ وَلَا تَكُنْ مِنَ الْغَافِلِينَ",
    translation:
      "Dan ingatlah Tuhanmu dalam hatimu dengan rendah hati dan rasa takut, tanpa mengeraskan suara, pada waktu pagi dan petang, dan janganlah kamu termasuk orang-orang yang lalai.",
    kind: "quran",
    source: "QS. Al-A'raf [7]: 205",
  },
  {
    arabic: "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ",
    translation: "Perumpamaan orang yang mengingat Tuhannya dan yang tidak mengingat Tuhannya seperti orang yang hidup dan yang mati.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 6407",
  },
  {
    arabic: "لَا يَزَالُ لِسَانُكَ رَطْبًا مِنْ ذِكْرِ اللَّهِ",
    translation: "Hendaklah lisanmu senantiasa basah dengan zikir kepada Allah.",
    kind: "hadits",
    source: "HR. at-Tirmidzi no. 3375",
  },
];

export function renunganOfTheDay(dayNumber: number): Renungan {
  return RENUNGAN[dayNumber % RENUNGAN.length];
}
