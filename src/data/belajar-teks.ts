// DIBUAT OTOMATIS — jangan diubah manual.
// Teks: paket quran-json 3.1.2 (CC BY 4.0), bersumber dari quranenc.com. Setiap kata dengan `ref` sudah
// dicocokkan ke teks Al-Qur'an (surah:ayat:urutan kata). Tanda tanwin disesuaikan agar tampil benar di font Amiri.
export type Butir = { id: string; ar: string; latin: string; arti?: string; ref?: string };

export const KATA: Record<string, Butir[]> = {
 "huruf-1": [
  {
   "id": "k:أَبَ",
   "ar": "أَبَ",
   "latin": "aba"
  },
  {
   "id": "k:بَتَ",
   "ar": "بَتَ",
   "latin": "bata"
  },
  {
   "id": "k:ثَبَتَ",
   "ar": "ثَبَتَ",
   "latin": "tsabata"
  },
  {
   "id": "k:تَابَ",
   "ar": "تَابَ",
   "latin": "taaba",
   "ref": "5:39:2"
  }
 ],
 "huruf-2": [
  {
   "id": "k:لَكَ",
   "ar": "لَكَ",
   "latin": "laka",
   "ref": "94:4:2"
  },
  {
   "id": "k:كَتَبَ",
   "ar": "كَتَبَ",
   "latin": "kataba",
   "ref": "58:21:1"
  },
  {
   "id": "k:كَانَ",
   "ar": "كَانَ",
   "latin": "kaana",
   "ref": "84:13:2"
  },
  {
   "id": "k:لَنَا",
   "ar": "لَنَا",
   "latin": "lanaa",
   "ref": "92:13:2"
  },
  {
   "id": "k:أَكَلَ",
   "ar": "أَكَلَ",
   "latin": "akala",
   "ref": "5:3:17"
  },
  {
   "id": "k:لَا",
   "ar": "لَا",
   "latin": "laa",
   "ref": "88:7:1"
  }
 ],
 "huruf-3": [
  {
   "id": "k:مَا",
   "ar": "مَا",
   "latin": "maa",
   "ref": "101:2:1"
  },
  {
   "id": "k:وَلَا",
   "ar": "وَلَا",
   "latin": "walaa",
   "ref": "107:3:1"
  },
  {
   "id": "k:كَمَا",
   "ar": "كَمَا",
   "latin": "kamaa",
   "ref": "46:35:2"
  },
  {
   "id": "k:لَهَا",
   "ar": "لَهَا",
   "latin": "lahaa",
   "ref": "99:3:4"
  },
  {
   "id": "k:هَلَكَ",
   "ar": "هَلَكَ",
   "latin": "halaka",
   "ref": "69:29:1"
  },
  {
   "id": "k:وَهَبَ",
   "ar": "وَهَبَ",
   "latin": "wahaba",
   "ref": "14:39:4"
  },
  {
   "id": "k:وَكَانَ",
   "ar": "وَكَانَ",
   "latin": "wakaana",
   "ref": "18:34:1"
  }
 ],
 "huruf-4": [
  {
   "id": "k:أَرَادَ",
   "ar": "أَرَادَ",
   "latin": "araada",
   "ref": "39:4:2"
  },
  {
   "id": "k:مَاذَا",
   "ar": "مَاذَا",
   "latin": "maadzaa",
   "ref": "2:215:2"
  },
  {
   "id": "k:تَرَكَ",
   "ar": "تَرَكَ",
   "latin": "taraka",
   "ref": "4:7:4"
  },
  {
   "id": "k:أَمَرَ",
   "ar": "أَمَرَ",
   "latin": "amara",
   "ref": "96:12:2"
  },
  {
   "id": "k:ذَهَبَ",
   "ar": "ذَهَبَ",
   "latin": "dzahaba",
   "ref": "75:33:2"
  },
  {
   "id": "k:نَزَلَ",
   "ar": "نَزَلَ",
   "latin": "nazala",
   "ref": "26:193:1"
  },
  {
   "id": "k:تَبَارَكَ",
   "ar": "تَبَارَكَ",
   "latin": "tabaaraka",
   "ref": "25:1:1"
  }
 ],
 "huruf-5": [
  {
   "id": "k:أَخَذَ",
   "ar": "أَخَذَ",
   "latin": "akhadza",
   "ref": "5:12:2"
  },
  {
   "id": "k:وَجَدَ",
   "ar": "وَجَدَ",
   "latin": "wajada",
   "ref": "28:23:5"
  },
  {
   "id": "k:دَخَلَ",
   "ar": "دَخَلَ",
   "latin": "dakhala",
   "ref": "71:28:6"
  },
  {
   "id": "k:جَوَابَ",
   "ar": "جَوَابَ",
   "latin": "jawaaba",
   "ref": "29:24:3"
  },
  {
   "id": "k:خَتَمَ",
   "ar": "خَتَمَ",
   "latin": "khatama",
   "ref": "2:7:1"
  },
  {
   "id": "k:حَمَلَ",
   "ar": "حَمَلَ",
   "latin": "ḥamala",
   "ref": "20:111:8"
  },
  {
   "id": "k:نَجَا",
   "ar": "نَجَا",
   "latin": "najaa",
   "ref": "12:45:3"
  }
 ],
 "huruf-6": [
  {
   "id": "k:ضَرَبَ",
   "ar": "ضَرَبَ",
   "latin": "dharaba",
   "ref": "66:10:1"
  },
  {
   "id": "k:أَصَابَ",
   "ar": "أَصَابَ",
   "latin": "ashaaba",
   "ref": "64:11:2"
  },
  {
   "id": "k:كَسَبَ",
   "ar": "كَسَبَ",
   "latin": "kasaba",
   "ref": "111:2:6"
  },
  {
   "id": "k:شَرَحَ",
   "ar": "شَرَحَ",
   "latin": "syaraḥa",
   "ref": "39:22:2"
  },
  {
   "id": "k:شَكَرَ",
   "ar": "شَكَرَ",
   "latin": "syakara",
   "ref": "54:35:7"
  },
  {
   "id": "k:صَبَرَ",
   "ar": "صَبَرَ",
   "latin": "shabara",
   "ref": "42:43:2"
  },
  {
   "id": "k:سَأَلَ",
   "ar": "سَأَلَ",
   "latin": "sa-ala",
   "ref": "70:1:1"
  },
  {
   "id": "k:حَسَدَ",
   "ar": "حَسَدَ",
   "latin": "ḥasada",
   "ref": "113:5:5"
  }
 ],
 "huruf-7": [
  {
   "id": "k:قَالَ",
   "ar": "قَالَ",
   "latin": "qaala",
   "ref": "83:13:5"
  },
  {
   "id": "k:خَلَقَ",
   "ar": "خَلَقَ",
   "latin": "khalaqa",
   "ref": "96:2:1"
  },
  {
   "id": "k:مَعَ",
   "ar": "مَعَ",
   "latin": "ma'a",
   "ref": "94:5:2"
  },
  {
   "id": "k:جَعَلَ",
   "ar": "جَعَلَ",
   "latin": "ja'ala",
   "ref": "5:97:1"
  },
  {
   "id": "k:عَذَابَ",
   "ar": "عَذَابَ",
   "latin": "'adzaaba",
   "ref": "52:7:2"
  },
  {
   "id": "k:كَفَرَ",
   "ar": "كَفَرَ",
   "latin": "kafara",
   "ref": "5:17:2"
  },
  {
   "id": "k:بَلَغَ",
   "ar": "بَلَغَ",
   "latin": "balagha",
   "ref": "28:14:2"
  },
  {
   "id": "k:فَعَلَ",
   "ar": "فَعَلَ",
   "latin": "fa'ala",
   "ref": "105:1:4"
  }
 ],
 "huruf-8": [
  {
   "id": "k:ظَلَمَ",
   "ar": "ظَلَمَ",
   "latin": "zhalama",
   "ref": "27:11:3"
  },
  {
   "id": "k:ظَهَرَ",
   "ar": "ظَهَرَ",
   "latin": "zhahara",
   "ref": "30:41:1"
  },
  {
   "id": "k:أَحَاطَ",
   "ar": "أَحَاطَ",
   "latin": "aḥaatha",
   "ref": "48:21:6"
  },
  {
   "id": "k:طَبَعَ",
   "ar": "طَبَعَ",
   "latin": "thaba'a",
   "ref": "16:108:3"
  },
  {
   "id": "k:نَظَرَ",
   "ar": "نَظَرَ",
   "latin": "nazhara",
   "ref": "74:21:2"
  },
  {
   "id": "k:فَطَرَ",
   "ar": "فَطَرَ",
   "latin": "fathara",
   "ref": "6:79:5"
  },
  {
   "id": "k:طَالَ",
   "ar": "طَالَ",
   "latin": "thaala",
   "ref": "21:44:6"
  }
 ],
 "kasrah-dhammah": [
  {
   "id": "k:هُوَ",
   "ar": "هُوَ",
   "latin": "huwa",
   "ref": "112:1:2"
  },
  {
   "id": "k:وَهِيَ",
   "ar": "وَهِيَ",
   "latin": "wahiya",
   "ref": "11:42:1"
  },
  {
   "id": "k:كُتِبَ",
   "ar": "كُتِبَ",
   "latin": "kutiba",
   "ref": "22:4:1"
  },
  {
   "id": "k:عَلِمَ",
   "ar": "عَلِمَ",
   "latin": "'alima",
   "ref": "45:9:2"
  },
  {
   "id": "k:عَمِلَ",
   "ar": "عَمِلَ",
   "latin": "'amila",
   "ref": "45:15:2"
  },
  {
   "id": "k:خَسِرَ",
   "ar": "خَسِرَ",
   "latin": "khasira",
   "ref": "6:31:2"
  },
  {
   "id": "k:رَضِيَ",
   "ar": "رَضِيَ",
   "latin": "radhiya",
   "ref": "98:8:13"
  },
  {
   "id": "k:قُتِلَ",
   "ar": "قُتِلَ",
   "latin": "qutila",
   "ref": "85:4:1"
  },
  {
   "id": "k:أَذِنَ",
   "ar": "أَذِنَ",
   "latin": "adzina",
   "ref": "78:38:10"
  },
  {
   "id": "k:كَبُرَ",
   "ar": "كَبُرَ",
   "latin": "kabura",
   "ref": "61:3:1"
  }
 ],
 "mad": [
  {
   "id": "k:فِيهَا",
   "ar": "فِيهَا",
   "latin": "fiihaa",
   "ref": "98:3:1"
  },
  {
   "id": "k:كَانُواْ",
   "ar": "كَانُواْ",
   "latin": "kaanuu",
   "ref": "78:27:2"
  },
  {
   "id": "k:قَالُواْ",
   "ar": "قَالُواْ",
   "latin": "qaaluu",
   "ref": "79:12:1"
  },
  {
   "id": "k:إِذَا",
   "ar": "إِذَا",
   "latin": "idzaa",
   "ref": "81:1:1"
  },
  {
   "id": "k:ذَٰلِكَ",
   "ar": "ذَٰلِكَ",
   "latin": "dzaalika",
   "ref": "78:39:1"
  },
  {
   "id": "k:عَلَىٰ",
   "ar": "عَلَىٰ",
   "latin": "'alaa",
   "ref": "85:7:2"
  },
  {
   "id": "k:هَٰذَا",
   "ar": "هَٰذَا",
   "latin": "haadzaa",
   "ref": "87:18:2"
  },
  {
   "id": "k:بِهِۦ",
   "ar": "بِهِۦ",
   "latin": "bihii",
   "ref": "100:4:2"
  },
  {
   "id": "k:لَهُۥ",
   "ar": "لَهُۥ",
   "latin": "lahuu",
   "ref": "80:6:2"
  },
  {
   "id": "k:قِيلَ",
   "ar": "قِيلَ",
   "latin": "qiila",
   "ref": "36:26:1"
  },
  {
   "id": "k:يَقُولُ",
   "ar": "يَقُولُ",
   "latin": "yaquulu",
   "ref": "90:6:1"
  },
  {
   "id": "k:نُوحٍ",
   "ar": "نُوحٍ",
   "latin": "nuuḥin",
   "ref": "25:37:2"
  }
 ],
 "sukun": [
  {
   "id": "k:مِنْ",
   "ar": "مِنْ",
   "latin": "min",
   "ref": "80:18:1"
  },
  {
   "id": "k:لَهُمْ",
   "ar": "لَهُمْ",
   "latin": "lahum",
   "ref": "88:6:2"
  },
  {
   "id": "k:قُلْ",
   "ar": "قُلْ",
   "latin": "qul",
   "ref": "109:1:1"
  },
  {
   "id": "k:لَمْ",
   "ar": "لَمْ",
   "latin": "lam",
   "ref": "98:1:1"
  },
  {
   "id": "k:عَلَيْهِ",
   "ar": "عَلَيْهِ",
   "latin": "'alaihi",
   "ref": "83:13:3"
  },
  {
   "id": "k:يَوْمَ",
   "ar": "يَوْمَ",
   "latin": "yauma",
   "ref": "101:4:1"
  },
  {
   "id": "k:قَدْ",
   "ar": "قَدْ",
   "latin": "qad",
   "ref": "91:9:1"
  },
  {
   "id": "k:نَحْنُ",
   "ar": "نَحْنُ",
   "latin": "naḥnu",
   "ref": "12:3:1"
  },
  {
   "id": "k:كَيْفَ",
   "ar": "كَيْفَ",
   "latin": "kaifa",
   "ref": "105:1:3"
  },
  {
   "id": "k:يَعْلَمُ",
   "ar": "يَعْلَمُ",
   "latin": "ya'lamu",
   "ref": "100:9:2"
  },
  {
   "id": "k:أَلَمْ",
   "ar": "أَلَمْ",
   "latin": "alam",
   "ref": "94:1:1"
  }
 ],
 "tanwin": [
  {
   "id": "k:أَحَدٌ",
   "ar": "أَحَدٌ",
   "latin": "aḥadun",
   "ref": "112:1:4"
  },
  {
   "id": "k:عَذَابٌ",
   "ar": "عَذَابٌ",
   "latin": "'adzaabun",
   "ref": "13:34:2"
  },
  {
   "id": "k:عَلِيمٌ",
   "ar": "عَلِيمٌ",
   "latin": "'aliimun",
   "ref": "49:8:6"
  },
  {
   "id": "k:رَحِيمٌ",
   "ar": "رَحِيمٌ",
   "latin": "raḥiimun",
   "ref": "2:192:6"
  },
  {
   "id": "k:خَيْرٌ",
   "ar": "خَيْرٌ",
   "latin": "khairun",
   "ref": "93:4:2"
  },
  {
   "id": "k:شَيْءٍ",
   "ar": "شَيْءٍ",
   "latin": "syai-in",
   "ref": "78:29:2"
  },
  {
   "id": "k:عَلِيمًا",
   "ar": "عَلِيمًا",
   "latin": "'aliiman",
   "ref": "4:70:7"
  },
  {
   "id": "k:نَارًا",
   "ar": "نَارًا",
   "latin": "naaran",
   "ref": "111:3:2"
  },
  {
   "id": "k:ءَايَةً",
   "ar": "ءَايَةً",
   "latin": "aayatan",
   "ref": "54:2:3"
  },
  {
   "id": "k:كِتَٰبٌ",
   "ar": "كِتَٰبٌ",
   "latin": "kitaabun",
   "ref": "83:9:1"
  }
 ],
 "tasydid": [
  {
   "id": "k:إِنَّ",
   "ar": "إِنَّ",
   "latin": "inna",
   "ref": "103:2:1"
  },
  {
   "id": "k:ثُمَّ",
   "ar": "ثُمَّ",
   "latin": "tsumma",
   "ref": "102:4:1"
  },
  {
   "id": "k:رَبِّ",
   "ar": "رَبِّ",
   "latin": "rabbi",
   "ref": "78:37:1"
  },
  {
   "id": "k:إِيَّاكَ",
   "ar": "إِيَّاكَ",
   "latin": "iyyaaka",
   "ref": "1:5:1"
  },
  {
   "id": "k:كُلِّ",
   "ar": "كُلِّ",
   "latin": "kulli",
   "ref": "97:4:8"
  },
  {
   "id": "k:حَتَّىٰ",
   "ar": "حَتَّىٰ",
   "latin": "ḥattaa",
   "ref": "102:2:1"
  },
  {
   "id": "k:إِلَّا",
   "ar": "إِلَّا",
   "latin": "illaa",
   "ref": "103:3:1"
  },
  {
   "id": "k:لَعَلَّكُمْ",
   "ar": "لَعَلَّكُمْ",
   "latin": "la'allakum",
   "ref": "26:129:3"
  },
  {
   "id": "k:مِمَّا",
   "ar": "مِمَّا",
   "latin": "mimmaa",
   "ref": "71:25:1"
  }
 ],
 "alif-lam": [
  {
   "id": "k:الْحَمْدُ",
   "ar": "الْحَمْدُ",
   "latin": "al-ḥamdu",
   "ref": "1:2:1"
  },
  {
   "id": "k:الْكِتَٰبُ",
   "ar": "الْكِتَٰبُ",
   "latin": "al-kitaabu",
   "ref": "2:2:2"
  },
  {
   "id": "k:الْأَرْضِ",
   "ar": "الْأَرْضِ",
   "latin": "al-ardhi",
   "ref": "88:20:2"
  },
  {
   "id": "k:الْقَمَرُ",
   "ar": "الْقَمَرُ",
   "latin": "al-qamaru",
   "ref": "75:8:2"
  },
  {
   "id": "k:الشَّمْسُ",
   "ar": "الشَّمْسُ",
   "latin": "asy-syamsu",
   "ref": "81:1:2"
  },
  {
   "id": "k:النَّاسِ",
   "ar": "النَّاسِ",
   "latin": "an-naasi",
   "ref": "114:2:2"
  },
  {
   "id": "k:الرَّحْمَٰنِ",
   "ar": "الرَّحْمَٰنِ",
   "latin": "ar-raḥmaani",
   "ref": "1:3:1"
  },
  {
   "id": "k:السَّمَٰوَٰتِ",
   "ar": "السَّمَٰوَٰتِ",
   "latin": "as-samaawaati",
   "ref": "78:37:2"
  },
  {
   "id": "k:الصَّمَدُ",
   "ar": "الصَّمَدُ",
   "latin": "ash-shamadu",
   "ref": "112:2:2"
  },
  {
   "id": "k:الَّذِينَ",
   "ar": "الَّذِينَ",
   "latin": "alladziina",
   "ref": "83:2:1"
  },
  {
   "id": "k:اللَّهِ",
   "ar": "اللَّهِ",
   "latin": "allaahi",
   "ref": "1:1:2"
  }
 ],
 "waqaf": [
  {
   "id": "w:الْعَٰلَمِينَ",
   "ar": "الْعَٰلَمِينَ",
   "latin": "al-'aalamiin",
   "ref": "1:2:4"
  },
  {
   "id": "w:أَحَدٌ",
   "ar": "أَحَدٌ",
   "latin": "aḥad",
   "ref": "112:1:4"
  },
  {
   "id": "w:الْفَلَقِ",
   "ar": "الْفَلَقِ",
   "latin": "al-falaq",
   "ref": "113:1:4"
  },
  {
   "id": "w:الْمُسْتَقِيمَ",
   "ar": "الْمُسْتَقِيمَ",
   "latin": "al-mustaqiim",
   "ref": "1:6:3"
  },
  {
   "id": "w:تَوَّابًا",
   "ar": "تَوَّابًا",
   "latin": "tawwaabaa",
   "ref": "4:16:13"
  },
  {
   "id": "w:الْقَارِعَةُ",
   "ar": "الْقَارِعَةُ",
   "latin": "al-qaari'ah",
   "ref": "101:1:1"
  },
  {
   "id": "w:نَسْتَعِينُ",
   "ar": "نَسْتَعِينُ",
   "latin": "nasta'iin",
   "ref": "1:5:4"
  }
 ],
 "kata-1": [
  {
   "id": "k:مِن",
   "ar": "مِن",
   "latin": "min",
   "arti": "dari",
   "ref": "113:2:1"
  },
  {
   "id": "k:فِي",
   "ar": "فِي",
   "latin": "fii",
   "arti": "di dalam",
   "ref": "111:5:1"
  },
  {
   "id": "k:مَا",
   "ar": "مَا",
   "latin": "maa",
   "arti": "apa / tidak",
   "ref": "101:2:1"
  },
  {
   "id": "k:اللَّهِ",
   "ar": "اللَّهِ",
   "latin": "allaahi",
   "arti": "Allah",
   "ref": "1:1:2"
  },
  {
   "id": "k:الَّذِينَ",
   "ar": "الَّذِينَ",
   "latin": "alladziina",
   "arti": "orang-orang yang",
   "ref": "83:2:1"
  },
  {
   "id": "k:لَا",
   "ar": "لَا",
   "latin": "laa",
   "arti": "tidak",
   "ref": "88:7:1"
  },
  {
   "id": "k:اللَّهُ",
   "ar": "اللَّهُ",
   "latin": "allaahu",
   "arti": "Allah",
   "ref": "112:2:1"
  },
  {
   "id": "k:مِنَ",
   "ar": "مِنَ",
   "latin": "mina",
   "arti": "dari",
   "ref": "114:6:1"
  },
  {
   "id": "k:إِنَّ",
   "ar": "إِنَّ",
   "latin": "inna",
   "arti": "sesungguhnya",
   "ref": "103:2:1"
  },
  {
   "id": "k:وَلَا",
   "ar": "وَلَا",
   "latin": "walaa",
   "arti": "dan tidak",
   "ref": "107:3:1"
  }
 ],
 "kata-2": [
  {
   "id": "k:اللَّهَ",
   "ar": "اللَّهَ",
   "latin": "allaaha",
   "arti": "Allah",
   "ref": "96:14:4"
  },
  {
   "id": "k:إِلَّا",
   "ar": "إِلَّا",
   "latin": "illaa",
   "arti": "kecuali",
   "ref": "103:3:1"
  },
  {
   "id": "k:وَمَا",
   "ar": "وَمَا",
   "latin": "wamaa",
   "arti": "dan apa / dan tidak",
   "ref": "80:3:1"
  },
  {
   "id": "k:أَن",
   "ar": "أَن",
   "latin": "an",
   "arti": "bahwa",
   "ref": "80:2:1"
  },
  {
   "id": "k:قَالَ",
   "ar": "قَالَ",
   "latin": "qaala",
   "arti": "ia berkata",
   "ref": "83:13:5"
  },
  {
   "id": "k:مِنْ",
   "ar": "مِنْ",
   "latin": "min",
   "arti": "dari",
   "ref": "80:18:1"
  },
  {
   "id": "k:عَلَىٰ",
   "ar": "عَلَىٰ",
   "latin": "'alaa",
   "arti": "di atas",
   "ref": "85:7:2"
  },
  {
   "id": "k:ثُمَّ",
   "ar": "ثُمَّ",
   "latin": "tsumma",
   "arti": "kemudian",
   "ref": "102:4:1"
  },
  {
   "id": "k:كَانَ",
   "ar": "كَانَ",
   "latin": "kaana",
   "arti": "adalah",
   "ref": "84:13:2"
  },
  {
   "id": "k:ذَٰلِكَ",
   "ar": "ذَٰلِكَ",
   "latin": "dzaalika",
   "arti": "itu",
   "ref": "78:39:1"
  }
 ],
 "kata-3": [
  {
   "id": "k:مَن",
   "ar": "مَن",
   "latin": "man",
   "arti": "siapa / orang yang",
   "ref": "101:6:2"
  },
  {
   "id": "k:هُوَ",
   "ar": "هُوَ",
   "latin": "huwa",
   "arti": "dia",
   "ref": "112:1:2"
  },
  {
   "id": "k:أَوْ",
   "ar": "أَوْ",
   "latin": "au",
   "arti": "atau",
   "ref": "80:4:1"
  },
  {
   "id": "k:بِهِۦ",
   "ar": "بِهِۦ",
   "latin": "bihii",
   "arti": "dengannya",
   "ref": "100:4:2"
  },
  {
   "id": "k:بِمَا",
   "ar": "بِمَا",
   "latin": "bimaa",
   "arti": "dengan apa",
   "ref": "84:23:3"
  },
  {
   "id": "k:إِن",
   "ar": "إِن",
   "latin": "in",
   "arti": "jika",
   "ref": "86:4:1"
  },
  {
   "id": "k:لَهُمْ",
   "ar": "لَهُمْ",
   "latin": "lahum",
   "arti": "bagi mereka",
   "ref": "88:6:2"
  },
  {
   "id": "k:عَلَى",
   "ar": "عَلَى",
   "latin": "'alaa",
   "arti": "di atas",
   "ref": "83:23:1"
  },
  {
   "id": "k:وَاللَّهُ",
   "ar": "وَاللَّهُ",
   "latin": "wallaahu",
   "arti": "dan Allah",
   "ref": "85:20:1"
  },
  {
   "id": "k:الْأَرْضِ",
   "ar": "الْأَرْضِ",
   "latin": "al-ardhi",
   "arti": "bumi",
   "ref": "88:20:2"
  }
 ],
 "kata-4": [
  {
   "id": "k:لَكُمْ",
   "ar": "لَكُمْ",
   "latin": "lakum",
   "arti": "bagi kalian",
   "ref": "109:6:1"
  },
  {
   "id": "k:قُلْ",
   "ar": "قُلْ",
   "latin": "qul",
   "arti": "katakanlah",
   "ref": "109:1:1"
  },
  {
   "id": "k:الَّذِي",
   "ar": "الَّذِي",
   "latin": "alladzii",
   "arti": "yang",
   "ref": "87:2:1"
  },
  {
   "id": "k:لَهُۥ",
   "ar": "لَهُۥ",
   "latin": "lahuu",
   "arti": "baginya",
   "ref": "80:6:2"
  },
  {
   "id": "k:ءَامَنُواْ",
   "ar": "ءَامَنُواْ",
   "latin": "aamanuu",
   "arti": "beriman",
   "ref": "103:3:3"
  },
  {
   "id": "k:فِيهَا",
   "ar": "فِيهَا",
   "latin": "fiihaa",
   "arti": "di dalamnya",
   "ref": "98:3:1"
  },
  {
   "id": "k:إِلَىٰ",
   "ar": "إِلَىٰ",
   "latin": "ilaa",
   "arti": "kepada",
   "ref": "79:44:1"
  },
  {
   "id": "k:كَانُواْ",
   "ar": "كَانُواْ",
   "latin": "kaanuu",
   "arti": "mereka adalah",
   "ref": "78:27:2"
  },
  {
   "id": "k:وَمَن",
   "ar": "وَمَن",
   "latin": "waman",
   "arti": "dan siapa",
   "ref": "99:8:1"
  },
  {
   "id": "k:شَيْءٍ",
   "ar": "شَيْءٍ",
   "latin": "syai-in",
   "arti": "sesuatu",
   "ref": "78:29:2"
  }
 ],
 "kata-5": [
  {
   "id": "k:السَّمَٰوَٰتِ",
   "ar": "السَّمَٰوَٰتِ",
   "latin": "as-samaawaati",
   "arti": "langit",
   "ref": "78:37:2"
  },
  {
   "id": "k:قَالُواْ",
   "ar": "قَالُواْ",
   "latin": "qaaluu",
   "arti": "mereka berkata",
   "ref": "79:12:1"
  },
  {
   "id": "k:وَهُوَ",
   "ar": "وَهُوَ",
   "latin": "wahuwa",
   "arti": "dan dia",
   "ref": "80:9:1"
  },
  {
   "id": "k:إِذَا",
   "ar": "إِذَا",
   "latin": "idzaa",
   "arti": "apabila",
   "ref": "81:1:1"
  },
  {
   "id": "k:كَفَرُواْ",
   "ar": "كَفَرُواْ",
   "latin": "kafaruu",
   "arti": "kafir / ingkar",
   "ref": "90:19:2"
  },
  {
   "id": "k:وَالَّذِينَ",
   "ar": "وَالَّذِينَ",
   "latin": "walladziina",
   "arti": "dan orang-orang yang",
   "ref": "90:19:1"
  },
  {
   "id": "k:لَمْ",
   "ar": "لَمْ",
   "latin": "lam",
   "arti": "tidak (belum)",
   "ref": "98:1:1"
  },
  {
   "id": "k:هَٰذَا",
   "ar": "هَٰذَا",
   "latin": "haadzaa",
   "arti": "ini",
   "ref": "87:18:2"
  },
  {
   "id": "k:إِذْ",
   "ar": "إِذْ",
   "latin": "idz",
   "arti": "ketika",
   "ref": "85:6:1"
  },
  {
   "id": "k:كُنتُمْ",
   "ar": "كُنتُمْ",
   "latin": "kuntum",
   "arti": "kalian adalah",
   "ref": "3:110:1"
  }
 ]
};

export type SurahLatihan = { no: number; nama: string; ayat: string[] };

export const SURAH: SurahLatihan[] = [
 {
  "no": 1,
  "nama": "Al-Fatihah",
  "ayat": [
   "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ",
   "ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ",
   "ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ",
   "مَٰلِكِ يَوۡمِ ٱلدِّينِ",
   "إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ",
   "ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ",
   "صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ"
  ]
 },
 {
  "no": 114,
  "nama": "An-Nas",
  "ayat": [
   "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
   "مَلِكِ ٱلنَّاسِ",
   "إِلَٰهِ ٱلنَّاسِ",
   "مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ",
   "ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ",
   "مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ"
  ]
 },
 {
  "no": 113,
  "nama": "Al-Falaq",
  "ayat": [
   "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ",
   "مِن شَرِّ مَا خَلَقَ",
   "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
   "وَمِن شَرِّ ٱلنَّفَّـٰثَٰتِ فِي ٱلۡعُقَدِ",
   "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"
  ]
 },
 {
  "no": 112,
  "nama": "Al-Ikhlas",
  "ayat": [
   "قُلۡ هُوَ ٱللَّهُ أَحَدٌ",
   "ٱللَّهُ ٱلصَّمَدُ",
   "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ",
   "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ"
  ]
 },
 {
  "no": 110,
  "nama": "An-Nasr",
  "ayat": [
   "إِذَا جَآءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ",
   "وَرَأَيۡتَ ٱلنَّاسَ يَدۡخُلُونَ فِي دِينِ ٱللَّهِ أَفۡوَاجࣰا",
   "فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥ كَانَ تَوَّابَۢا"
  ]
 },
 {
  "no": 108,
  "nama": "Al-Kausar",
  "ayat": [
   "إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ",
   "فَصَلِّ لِرَبِّكَ وَٱنۡحَرۡ",
   "إِنَّ شَانِئَكَ هُوَ ٱلۡأَبۡتَرُ"
  ]
 },
 {
  "no": 103,
  "nama": "Al-'Asr",
  "ayat": [
   "وَٱلۡعَصۡرِ",
   "إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ",
   "إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ"
  ]
 }
];
