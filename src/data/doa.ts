// DOA HARIAN — setiap doa mencantumkan sumber (Al-Qur'an atau hadits).
// PENTING: minta ustadz/ahli memeriksa ulang sebelum rilis publik.

import type { SourceKind } from "./dzikir";

export type Doa = {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  kind: SourceKind;
  source: string;
  note?: string;
};

export const DOA: Doa[] = [
  {
    id: "bangun-tidur",
    title: "Doa bangun tidur",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdu lillaahil ladzii ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuur.",
    translation:
      "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kebangkitan.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 6324",
  },
  {
    id: "sebelum-tidur",
    title: "Doa sebelum tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    latin: "Bismikallaahumma amuutu wa ahyaa.",
    translation: "Dengan nama-Mu, ya Allah, aku mati dan aku hidup.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 6324",
  },
  {
    id: "sebelum-makan",
    title: "Doa sebelum makan",
    arabic: "بِسْمِ اللَّهِ",
    latin: "Bismillaah.",
    translation: "Dengan nama Allah.",
    kind: "hadits",
    source: "HR. Abu Dawud no. 3767, at-Tirmidzi no. 1858",
    note: "Jika lupa di awal, ucapkan: بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ (Bismillaahi awwalahuu wa aakhirah — dengan nama Allah di awal dan akhirnya).",
  },
  {
    id: "sesudah-makan",
    title: "Doa sesudah makan",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    latin: "Alhamdu lillaahil ladzii ath'amanii haadzaa wa razaqaniihi min ghairi haulin minnii wa laa quwwah.",
    translation:
      "Segala puji bagi Allah yang telah memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
    kind: "hadits",
    source: "HR. Abu Dawud no. 4023, at-Tirmidzi no. 3458",
  },
  {
    id: "masuk-kamar-mandi",
    title: "Doa masuk kamar mandi / WC",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    latin: "Allaahumma innii a'uudzu bika minal khubutsi wal khabaa-its.",
    translation: "Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 142, Muslim no. 375",
  },
  {
    id: "keluar-kamar-mandi",
    title: "Doa keluar kamar mandi / WC",
    arabic: "غُفْرَانَكَ",
    latin: "Ghufraanak.",
    translation: "Aku memohon ampunan-Mu.",
    kind: "hadits",
    source: "HR. Abu Dawud no. 30, at-Tirmidzi no. 7",
  },
  {
    id: "keluar-rumah",
    title: "Doa keluar rumah",
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Bismillaah, tawakkaltu 'alallaah, wa laa haula wa laa quwwata illaa billaah.",
    translation:
      "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan tiada kekuatan kecuali dengan pertolongan Allah.",
    kind: "hadits",
    source: "HR. Abu Dawud no. 5095, at-Tirmidzi no. 3426",
  },
  {
    id: "masuk-masjid",
    title: "Doa masuk masjid",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    latin: "Allaahummaftah lii abwaaba rahmatik.",
    translation: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
    kind: "hadits",
    source: "HR. Muslim no. 713",
  },
  {
    id: "keluar-masjid",
    title: "Doa keluar masjid",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    latin: "Allaahumma innii as-aluka min fadhlik.",
    translation: "Ya Allah, sesungguhnya aku memohon karunia-Mu.",
    kind: "hadits",
    source: "HR. Muslim no. 713",
  },
  {
    id: "naik-kendaraan",
    title: "Doa naik kendaraan",
    arabic:
      "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    latin:
      "Subhaanal ladzii sakhkhara lanaa haadzaa wa maa kunnaa lahuu muqriniin, wa innaa ilaa rabbinaa lamunqalibuun.",
    translation:
      "Mahasuci Allah yang telah menundukkan (kendaraan) ini untuk kami, padahal sebelumnya kami tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.",
    kind: "quran",
    source: "QS. Az-Zukhruf [43]: 13–14; dibaca Nabi ﷺ saat safar: HR. Muslim no. 1342",
  },
  {
    id: "kebaikan-dunia-akhirat",
    title: "Doa kebaikan dunia dan akhirat",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin: "Rabbanaa aatinaa fid dunyaa hasanah, wa fil aakhirati hasanah, wa qinaa 'adzaaban naar.",
    translation:
      "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.",
    kind: "quran",
    source: "QS. Al-Baqarah [2]: 201; doa yang paling sering dibaca Nabi ﷺ: HR. al-Bukhari no. 6389",
  },
  {
    id: "orang-tua",
    title: "Doa untuk kedua orang tua",
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    latin: "Rabbirhamhumaa kamaa rabbayaanii shaghiiraa.",
    translation: "Wahai Tuhanku, sayangilah keduanya sebagaimana mereka berdua telah mendidikku sewaktu kecil.",
    kind: "quran",
    source: "QS. Al-Isra' [17]: 24",
  },
  {
    id: "tambah-ilmu",
    title: "Doa memohon tambahan ilmu",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    latin: "Rabbi zidnii 'ilmaa.",
    translation: "Wahai Tuhanku, tambahkanlah kepadaku ilmu.",
    kind: "quran",
    source: "QS. Thaha [20]: 114",
  },
];

export function doaOfTheDay(dayNumber: number): Doa {
  return DOA[dayNumber % DOA.length];
}
