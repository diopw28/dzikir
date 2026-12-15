// Dalil tentang keutamaan berinfaq yang ditampilkan di halaman Infaq.
// Setiap teks WAJIB memiliki sumber. Mohon diperiksa ulang oleh ustadz sebelum diubah.

import type { SourceKind } from "./dzikir";

export type Dalil = {
  title: string;
  arabic: string;
  translation: string;
  kind: SourceKind;
  source: string;
};

export const DALIL_INFAQ: Dalil[] = [
  {
    title: "Pahala infaq dilipatgandakan",
    arabic:
      "مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَنْ يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
    translation:
      "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji. Allah melipatgandakan bagi siapa yang Dia kehendaki, dan Allah Mahaluas lagi Maha Mengetahui.",
    kind: "quran",
    source: "QS. Al-Baqarah [2]: 261",
  },
  {
    title: "Allah akan menggantinya",
    arabic: "وَمَا أَنْفَقْتُمْ مِنْ شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ",
    translation:
      "Dan apa saja yang kamu infakkan, Allah akan menggantinya, dan Dialah pemberi rezeki yang terbaik.",
    kind: "quran",
    source: "QS. Saba' [34]: 39",
  },
  {
    title: "Sedekah tidak mengurangi harta",
    arabic: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
    translation: "Sedekah tidak akan mengurangi harta.",
    kind: "hadits",
    source: "HR. Muslim no. 2588",
  },
  {
    title: "Amal yang terus mengalir",
    arabic:
      "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    translation:
      "Apabila manusia meninggal dunia, terputuslah amalnya kecuali dari tiga perkara: sedekah jariyah, ilmu yang bermanfaat, atau anak saleh yang mendoakannya.",
    kind: "hadits",
    source: "HR. Muslim no. 1631",
  },
];
