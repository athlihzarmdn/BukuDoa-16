export interface Prayer {
  id: number;
  name: string;
  arabic: string;
  translation: string;
}

export const prayers: Prayer[] = [
  {
    id: 1,
    name: "Doa Sebelum Makan",
    arabic: "اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    translation: "Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka."
  },
  {
    id: 2,
    name: "Doa Sesudah Makan", 
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ",
    translation: "Segala puji bagi Allah yang telah memberi makan dan minum kepada kami serta menjadikan kami sebagai orang-orang muslim."
  },
  {
    id: 3,
    name: "Doa Sebelum Tidur",
    arabic: "اَللّٰهُمَّ بِاسْمِكَ اَمُوْتُ وَاَحْيَا",
    translation: "Ya Allah, dengan nama-Mu aku mati dan aku hidup."
  },
  {
    id: 4,
    name: "Doa Bangun Tidur",
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَحْيَانَا بَعْدَ مَا اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ",
    translation: "Segala puji bagi Allah yang telah menghidupkan kami sesudah kami mati (tidur) dan kepada-Nya kami akan dibangkitkan."
  },
  {
    id: 5,
    name: "Doa Masuk Kamar Mandi",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَآئِثِ",
    translation: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan."
  },
  {
    id: 6,
    name: "Doa Keluar Kamar Mandi",
    arabic: "غُفْرَانَكَ اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَذْهَبَ عَنِّي الْاَذٰى وَعَافَانِيْ",
    translation: "Aku mohon ampunan-Mu. Segala puji bagi Allah yang telah menghilangkan dari diriku kotoran dan yang telah menyehatkan aku."
  },
  {
    id: 7,
    name: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ",
    translation: "Dengan nama Allah, aku bertawakal kepada Allah, dan tidak ada daya upaya kecuali dengan pertolongan Allah."
  },
  {
    id: 8,
    name: "Doa Masuk Rumah",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَسْاَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا وَعَلَى اللّٰهِ رَبِّنَا تَوَكَّلْنَا",
    translation: "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar dengan nama Allah kami masuk, dan dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal."
  }
];