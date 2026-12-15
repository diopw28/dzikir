// PUSTAKA ZIKIR
// Setiap bacaan WAJIB memiliki sumber. `kind` membedakan teks Al-Qur'an dan zikir dari hadits.
// Terjemahan Indonesia ditulis ringkas mengikuti makna umum; untuk ayat Al-Qur'an,
// rujuk juga Al-Qur'an dan Terjemahannya (Kemenag RI).
// PENTING: sebelum rilis publik, minta ustadz/ahli yang kompeten memeriksa ulang teks Arab,
// transliterasi, terjemahan, dan nomor hadits.

export type SourceKind = "quran" | "hadits";

export type CategoryId = "pagi" | "petang" | "setelah-salat" | "harian" | "istighfar" | "shalawat";

export type Category = {
  id: CategoryId;
  title: string;
  description: string;
};

export type DzikirItem = {
  id: string;
  title: string;
  categories: CategoryId[];
  arabic: string;
  latin: string;
  translation: string;
  repeat: number;
  repeatNote?: string;
  kind: SourceKind;
  source: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "pagi",
    title: "Zikir Pagi",
    description: "Dibaca setelah salat Subuh hingga matahari meninggi.",
  },
  {
    id: "petang",
    title: "Zikir Petang",
    description: "Dibaca setelah salat Asar hingga menjelang malam.",
  },
  {
    id: "setelah-salat",
    title: "Zikir Setelah Salat",
    description: "Zikir yang diajarkan untuk dibaca seusai salat fardu.",
  },
  {
    id: "harian",
    title: "Zikir Harian",
    description: "Kalimat zikir ringan yang bisa dibaca kapan saja.",
  },
  {
    id: "istighfar",
    title: "Istighfar",
    description: "Bacaan memohon ampunan kepada Allah.",
  },
  {
    id: "shalawat",
    title: "Shalawat",
    description: "Shalawat kepada Nabi Muhammad ﷺ.",
  },
];

export const DZIKIR: DzikirItem[] = [
  // ---------------- Al-Qur'an ----------------
  {
    id: "ayat-kursi",
    title: "Ayat Kursi",
    categories: ["pagi", "petang", "setelah-salat"],
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    latin:
      "Allaahu laa ilaaha illaa huwal hayyul qayyuum, laa ta'khudzuhuu sinatuw wa laa naum, lahuu maa fis samaawaati wa maa fil ardh, man dzal ladzii yasyfa'u 'indahuu illaa bi-idznih, ya'lamu maa baina aidiihim wa maa khalfahum, wa laa yuhiithuuna bisyai-im min 'ilmihii illaa bimaa syaa', wasi'a kursiyyuhus samaawaati wal ardh, wa laa ya-uuduhuu hifzhuhumaa, wa huwal 'aliyyul 'azhiim.",
    translation:
      "Allah, tidak ada tuhan selain Dia, Yang Mahahidup lagi terus-menerus mengurus makhluk-Nya. Dia tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan dan di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya kecuali apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dia Mahatinggi lagi Mahaagung.",
    repeat: 1,
    kind: "quran",
    source: "QS. Al-Baqarah [2]: 255",
  },
  {
    id: "al-ikhlas",
    title: "Surah Al-Ikhlas",
    categories: ["pagi", "petang"],
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    latin:
      "Bismillaahir rahmaanir rahiim. Qul huwallaahu ahad. Allaahush shamad. Lam yalid wa lam yuulad. Wa lam yakul lahuu kufuwan ahad.",
    translation:
      "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Katakanlah: Dialah Allah Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak diperanakkan. Dan tidak ada sesuatu pun yang setara dengan-Nya.",
    repeat: 3,
    repeatNote: "Al-Ikhlas, Al-Falaq, dan An-Nas masing-masing dibaca 3 kali pagi dan petang.",
    kind: "quran",
    source: "QS. Al-Ikhlas [112]: 1–4. Anjuran pagi-petang 3x: HR. Abu Dawud no. 5082, at-Tirmidzi no. 3575",
  },
  {
    id: "al-falaq",
    title: "Surah Al-Falaq",
    categories: ["pagi", "petang"],
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    latin:
      "Bismillaahir rahmaanir rahiim. Qul a'uudzu birabbil falaq. Min syarri maa khalaq. Wa min syarri ghaasiqin idzaa waqab. Wa min syarrin naffaatsaati fil 'uqad. Wa min syarri haasidin idzaa hasad.",
    translation:
      "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh, dari kejahatan makhluk yang Dia ciptakan, dari kejahatan malam apabila telah gelap gulita, dari kejahatan perempuan-perempuan penyihir yang meniup pada buhul-buhul, dan dari kejahatan orang yang dengki apabila dia dengki.",
    repeat: 3,
    kind: "quran",
    source: "QS. Al-Falaq [113]: 1–5. Anjuran pagi-petang 3x: HR. Abu Dawud no. 5082, at-Tirmidzi no. 3575",
  },
  {
    id: "an-nas",
    title: "Surah An-Nas",
    categories: ["pagi", "petang"],
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    latin:
      "Bismillaahir rahmaanir rahiim. Qul a'uudzu birabbin naas. Malikin naas. Ilaahin naas. Min syarril waswaasil khannaas. Alladzii yuwaswisu fii shuduurin naas. Minal jinnati wan naas.",
    translation:
      "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Katakanlah: Aku berlindung kepada Tuhan manusia, Raja manusia, sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan kejahatan ke dalam dada manusia, dari golongan jin dan manusia.",
    repeat: 3,
    kind: "quran",
    source: "QS. An-Nas [114]: 1–6. Anjuran pagi-petang 3x: HR. Abu Dawud no. 5082, at-Tirmidzi no. 3575",
  },

  // ---------------- Zikir pagi & petang (hadits) ----------------
  {
    id: "ashbahna",
    title: "Ashbahnaa wa ashbahal mulku lillaah",
    categories: ["pagi"],
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    latin:
      "Ashbahnaa wa ashbahal mulku lillaah, walhamdu lillaah, laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir. Rabbi as-aluka khaira maa fii haadzal yaumi wa khaira maa ba'dah, wa a'uudzu bika min syarri maa fii haadzal yaumi wa syarri maa ba'dah. Rabbi a'uudzu bika minal kasali wa suu-il kibar. Rabbi a'uudzu bika min 'adzaabin fin naari wa 'adzaabin fil qabr.",
    translation:
      "Kami memasuki waktu pagi dan kerajaan hanya milik Allah. Segala puji bagi Allah. Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu. Wahai Tuhanku, aku memohon kebaikan hari ini dan kebaikan sesudahnya, dan aku berlindung kepada-Mu dari keburukan hari ini dan keburukan sesudahnya. Wahai Tuhanku, aku berlindung kepada-Mu dari kemalasan dan keburukan di masa tua. Wahai Tuhanku, aku berlindung kepada-Mu dari azab neraka dan azab kubur.",
    repeat: 1,
    kind: "hadits",
    source: "HR. Muslim no. 2723",
  },
  {
    id: "amsaina",
    title: "Amsainaa wa amsal mulku lillaah",
    categories: ["petang"],
    arabic:
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    latin:
      "Amsainaa wa amsal mulku lillaah, walhamdu lillaah, laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir. Rabbi as-aluka khaira maa fii haadzihil lailati wa khaira maa ba'dahaa, wa a'uudzu bika min syarri maa fii haadzihil lailati wa syarri maa ba'dahaa. Rabbi a'uudzu bika minal kasali wa suu-il kibar. Rabbi a'uudzu bika min 'adzaabin fin naari wa 'adzaabin fil qabr.",
    translation:
      "Kami memasuki waktu petang dan kerajaan hanya milik Allah. Segala puji bagi Allah. Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu. Wahai Tuhanku, aku memohon kebaikan malam ini dan kebaikan sesudahnya, dan aku berlindung kepada-Mu dari keburukan malam ini dan keburukan sesudahnya. Wahai Tuhanku, aku berlindung kepada-Mu dari kemalasan dan keburukan di masa tua. Wahai Tuhanku, aku berlindung kepada-Mu dari azab neraka dan azab kubur.",
    repeat: 1,
    kind: "hadits",
    source: "HR. Muslim no. 2723",
  },
  {
    id: "bika-ashbahna",
    title: "Allaahumma bika ashbahnaa",
    categories: ["pagi"],
    arabic:
      "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    latin:
      "Allaahumma bika ashbahnaa, wa bika amsainaa, wa bika nahyaa, wa bika namuut, wa ilaikan nusyuur.",
    translation:
      "Ya Allah, dengan (rahmat dan pertolongan)-Mu kami memasuki waktu pagi dan waktu petang. Dengan-Mu kami hidup dan dengan-Mu kami mati, dan kepada-Mu kebangkitan.",
    repeat: 1,
    kind: "hadits",
    source: "HR. Abu Dawud no. 5068, at-Tirmidzi no. 3391",
  },
  {
    id: "bika-amsaina",
    title: "Allaahumma bika amsainaa",
    categories: ["petang"],
    arabic:
      "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    latin:
      "Allaahumma bika amsainaa, wa bika ashbahnaa, wa bika nahyaa, wa bika namuut, wa ilaikal mashiir.",
    translation:
      "Ya Allah, dengan (rahmat dan pertolongan)-Mu kami memasuki waktu petang dan waktu pagi. Dengan-Mu kami hidup dan dengan-Mu kami mati, dan kepada-Mu tempat kembali.",
    repeat: 1,
    kind: "hadits",
    source: "HR. Abu Dawud no. 5068, at-Tirmidzi no. 3391",
  },
  {
    id: "bismillah-la-yadhurru",
    title: "Bismillaahil ladzii laa yadhurru",
    categories: ["pagi", "petang"],
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    latin:
      "Bismillaahil ladzii laa yadhurru ma'asmihii syai-un fil ardhi wa laa fis samaa-i wa huwas samii'ul 'aliim.",
    translation:
      "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi dan di langit yang dapat membahayakan, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.",
    repeat: 3,
    kind: "hadits",
    source: "HR. Abu Dawud no. 5088, at-Tirmidzi no. 3388",
  },
  {
    id: "radhitu",
    title: "Radhiitu billaahi rabbaa",
    categories: ["pagi", "petang"],
    arabic:
      "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    latin:
      "Radhiitu billaahi rabbaa, wa bil islaami diinaa, wa bi muhammadin shallallaahu 'alaihi wa sallama nabiyyaa.",
    translation:
      "Aku rida Allah sebagai Tuhanku, Islam sebagai agamaku, dan Muhammad ﷺ sebagai nabiku.",
    repeat: 3,
    kind: "hadits",
    source: "HR. Abu Dawud no. 5072, at-Tirmidzi no. 3389",
  },
  {
    id: "audzu-bikalimatillah",
    title: "A'uudzu bikalimaatillaahit taammaat",
    categories: ["petang"],
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    latin: "A'uudzu bikalimaatillaahit taammaati min syarri maa khalaq.",
    translation: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
    repeat: 3,
    kind: "hadits",
    source: "HR. Muslim no. 2709; bilangan 3 kali disebutkan dalam riwayat at-Tirmidzi",
  },
  {
    id: "subhanallah-wabihamdihi-100",
    title: "Subhaanallaahi wa bihamdih (100x)",
    categories: ["pagi", "petang"],
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    latin: "Subhaanallaahi wa bihamdih.",
    translation: "Mahasuci Allah dan segala puji bagi-Nya.",
    repeat: 100,
    kind: "hadits",
    source: "HR. Muslim no. 2692",
  },
  {
    id: "sayyidul-istighfar",
    title: "Sayyidul Istighfar",
    categories: ["pagi", "petang", "istighfar"],
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    latin:
      "Allaahumma anta rabbii laa ilaaha illaa anta, khalaqtanii wa ana 'abduka, wa ana 'alaa 'ahdika wa wa'dika mastatha'tu, a'uudzu bika min syarri maa shana'tu, abuu-u laka bini'matika 'alayya, wa abuu-u laka bidzanbii, faghfir lii, fa innahuu laa yaghfirudz dzunuuba illaa anta.",
    translation:
      "Ya Allah, Engkau Tuhanku, tiada tuhan selain Engkau. Engkau menciptakanku dan aku hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku, maka ampunilah aku. Sesungguhnya tidak ada yang mengampuni dosa selain Engkau.",
    repeat: 1,
    kind: "hadits",
    source: "HR. al-Bukhari no. 6306",
  },

  // ---------------- Setelah salat ----------------
  {
    id: "istighfar-salam",
    title: "Istighfar & Allaahumma antas salaam",
    categories: ["setelah-salat"],
    arabic:
      "أَسْتَغْفِرُ اللَّهَ (٣×) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    latin:
      "Astaghfirullaah (3x). Allaahumma antas salaam wa minkas salaam, tabaarakta yaa dzal jalaali wal ikraam.",
    translation:
      "Aku memohon ampun kepada Allah (3x). Ya Allah, Engkaulah As-Salam (Yang Maha Memberi keselamatan) dan dari-Mu keselamatan. Mahabanyak kebaikan-Mu, wahai Pemilik keagungan dan kemuliaan.",
    repeat: 1,
    repeatNote: "Istighfar dibaca 3 kali, lalu dilanjutkan doa ini.",
    kind: "hadits",
    source: "HR. Muslim no. 591",
  },
  {
    id: "la-mania",
    title: "Laa ilaaha illallaah wahdah... laa maani'a",
    categories: ["setelah-salat"],
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    latin:
      "Laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir. Allaahumma laa maani'a limaa a'thaita, wa laa mu'thiya limaa mana'ta, wa laa yanfa'u dzal jaddi minkal jadd.",
    translation:
      "Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu. Ya Allah, tidak ada yang dapat menghalangi apa yang Engkau berikan dan tidak ada yang dapat memberi apa yang Engkau tahan. Tidak bermanfaat kekayaan bagi pemiliknya di hadapan-Mu.",
    repeat: 1,
    kind: "hadits",
    source: "HR. al-Bukhari no. 844, Muslim no. 593",
  },
  {
    id: "tasbih-33",
    title: "Tasbih, Tahmid, Takbir 33x",
    categories: ["setelah-salat"],
    arabic:
      "سُبْحَانَ اللَّهِ (٣٣×) ۝ الْحَمْدُ لِلَّهِ (٣٣×) ۝ اللَّهُ أَكْبَرُ (٣٣×) ۝ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin:
      "Subhaanallaah (33x), Alhamdulillaah (33x), Allaahu akbar (33x), lalu: Laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir.",
    translation:
      "Mahasuci Allah (33x), segala puji bagi Allah (33x), Allah Mahabesar (33x), lalu digenapkan menjadi seratus dengan: Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu.",
    repeat: 1,
    repeatNote: "Gunakan Tasbih Digital untuk menghitung 33 kali.",
    kind: "hadits",
    source: "HR. Muslim no. 597",
  },

  // ---------------- Zikir harian ----------------
  {
    id: "kalimatani",
    title: "Subhaanallaahi wa bihamdih, subhaanallaahil 'azhiim",
    categories: ["harian"],
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    latin: "Subhaanallaahi wa bihamdih, subhaanallaahil 'azhiim.",
    translation: "Mahasuci Allah dan segala puji bagi-Nya, Mahasuci Allah Yang Mahaagung.",
    repeat: 1,
    repeatNote: "Boleh dibaca sebanyak-banyaknya kapan saja.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 6406, Muslim no. 2694",
  },
  {
    id: "empat-kalimat",
    title: "Empat kalimat zikir",
    categories: ["harian"],
    arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
    latin: "Subhaanallaah, walhamdu lillaah, wa laa ilaaha illallaah, wallaahu akbar.",
    translation: "Mahasuci Allah, segala puji bagi Allah, tiada tuhan selain Allah, dan Allah Mahabesar.",
    repeat: 1,
    repeatNote: "Boleh dibaca sebanyak-banyaknya kapan saja.",
    kind: "hadits",
    source: "HR. Muslim no. 2137",
  },
  {
    id: "hauqalah",
    title: "Laa haula wa laa quwwata illaa billaah",
    categories: ["harian"],
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Laa haula wa laa quwwata illaa billaah.",
    translation: "Tiada daya dan tiada kekuatan kecuali dengan pertolongan Allah.",
    repeat: 1,
    repeatNote: "Boleh dibaca sebanyak-banyaknya kapan saja.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 4205, Muslim no. 2704",
  },
  {
    id: "tahlil-100",
    title: "Tahlil 100x dalam sehari",
    categories: ["harian"],
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin:
      "Laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir.",
    translation:
      "Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu.",
    repeat: 100,
    kind: "hadits",
    source: "HR. al-Bukhari no. 3293, Muslim no. 2691",
  },

  // ---------------- Istighfar ----------------
  {
    id: "astaghfirullah-wa-atubu",
    title: "Astaghfirullaaha wa atuubu ilaih",
    categories: ["istighfar"],
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    latin: "Astaghfirullaaha wa atuubu ilaih.",
    translation: "Aku memohon ampun kepada Allah dan bertobat kepada-Nya.",
    repeat: 1,
    repeatNote: "Nabi ﷺ beristighfar lebih dari 70 kali dalam sehari.",
    kind: "hadits",
    source: "HR. al-Bukhari no. 6307",
  },
  {
    id: "rabbighfirli",
    title: "Rabbighfir lii wa tub 'alayya",
    categories: ["istighfar"],
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    latin: "Rabbighfir lii wa tub 'alayya, innaka antat tawwaabur rahiim.",
    translation:
      "Wahai Tuhanku, ampunilah aku dan terimalah tobatku. Sesungguhnya Engkau Maha Penerima tobat lagi Maha Penyayang.",
    repeat: 100,
    repeatNote: "Nabi ﷺ terhitung membacanya 100 kali dalam satu majelis.",
    kind: "hadits",
    source: "HR. Abu Dawud no. 1516, at-Tirmidzi no. 3434",
  },

  // ---------------- Shalawat ----------------
  {
    id: "shalawat-ibrahimiyah",
    title: "Shalawat Ibrahimiyah",
    categories: ["shalawat"],
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    latin:
      "Allaahumma shalli 'alaa muhammadin wa 'alaa aali muhammad, kamaa shallaita 'alaa ibraahiima wa 'alaa aali ibraahiim, innaka hamiidum majiid. Allaahumma baarik 'alaa muhammadin wa 'alaa aali muhammad, kamaa baarakta 'alaa ibraahiima wa 'alaa aali ibraahiim, innaka hamiidum majiid.",
    translation:
      "Ya Allah, limpahkanlah shalawat kepada Muhammad dan keluarga Muhammad sebagaimana Engkau telah melimpahkan shalawat kepada Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Mahamulia. Ya Allah, limpahkanlah keberkahan kepada Muhammad dan keluarga Muhammad sebagaimana Engkau telah melimpahkan keberkahan kepada Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Mahamulia.",
    repeat: 1,
    kind: "hadits",
    source: "HR. al-Bukhari no. 3370",
  },
  {
    id: "shalawat-pendek",
    title: "Shalawat pendek",
    categories: ["shalawat"],
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    latin: "Allaahumma shalli wa sallim 'alaa nabiyyinaa muhammad.",
    translation: "Ya Allah, limpahkanlah shalawat dan salam kepada nabi kami, Muhammad.",
    repeat: 1,
    repeatNote:
      "Perintah bershalawat terdapat dalam QS. Al-Ahzab [33]: 56. Lafaz ini adalah bentuk shalawat ringkas yang umum dibaca.",
    kind: "hadits",
    source: "Keutamaan bershalawat: HR. Muslim no. 408",
  },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function dzikirByCategory(id: CategoryId): DzikirItem[] {
  return DZIKIR.filter((d) => d.categories.includes(id));
}
