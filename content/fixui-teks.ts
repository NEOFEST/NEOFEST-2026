// Teks statis dari Figma frame 633 (node 633:214). Koordinat x,y,w,h sudah
// relatif terhadap frame (frame origin x=-629, y=95), kanvas 1280×3595.
// Sumber: daftar node teks diekstrak leader. Teks disalin verbatim, termasuk
// karakter newline (\n). fs = fontSize (px), color = warna hex dari Figma.
// Teks navbar (633:353..369) dan footer (633:337..340, 633:326, 633:329, @xxx, telepon)
// dirender sebagai HTML overlay di dalam kanvas; chrome global disembunyikan di / dan /tentang.
export const teksFixUi: {
  id: string;
  teks: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fs: number;
  color: string;
  ff: "PAGKAKI" | "Averia Libre" | "Kreon" | "Cinzel Decorative" | "JetBrains Mono";
}[] = [
  // NEOFEST huruf per huruf (633:309..314 → 7 huruf, x berturut-tambah)
  { id: "633:309", teks: "N", x: 478, y: 180, w: 55, h: 105, fs: 90, color: "#078D8C", ff: "PAGKAKI" },
  { id: "633:310", teks: "E", x: 525, y: 180, w: 55, h: 105, fs: 90, color: "#0A4A74", ff: "PAGKAKI" },
  { id: "633:311", teks: "O", x: 572, y: 180, w: 55, h: 105, fs: 90, color: "#67944B", ff: "PAGKAKI" },
  { id: "633:312", teks: "F", x: 619, y: 180, w: 55, h: 105, fs: 90, color: "#BAF38D", ff: "PAGKAKI" },
  { id: "633:313", teks: "E", x: 666, y: 180, w: 55, h: 105, fs: 90, color: "#DA0D1E", ff: "PAGKAKI" },
  { id: "633:314", teks: "S", x: 713, y: 180, w: 55, h: 105, fs: 90, color: "#F3620F", ff: "PAGKAKI" },
  { id: "633:315", teks: "T", x: 760, y: 180, w: 55, h: 105, fs: 90, color: "#FFCC00", ff: "PAGKAKI" },

  { id: "633:377", teks: "“Jelajahi, Ciptakan dan Rayakan”", x: 433, y: 254, w: 415, h: 26, fs: 15, color: "#084973", ff: "Averia Libre" },
  {
    id: "633:317",
    teks:
      "NEOFEST ( neo Festival) merupakan acara puncak Kabinet KM ITERA sebagai wadah kolaborasi, apresiasi, dan pengembangan kreativitas mahasiswa ITERA. Melalui konsep festival, NEOFAST menghadirkan berbagai kegiatan seperti, IIBFE (ITERA Innovation, Business and Food Expo) sebagai ajang inovasi dan kewirausahaan), ITGT (ITERA Got Talent) sebagai panggung bakat mahasiswa, serta Pameran Program Studi, UKM, Mimbar Seni, Tenant, dan berbagai aktivitas interaktif",
    x: 139,
    y: 693,
    w: 1002,
    h: 175,
    fs: 20,
    color: "#084973",
    ff: "Kreon",
  },
  { id: "I633:2213;471:183", teks: "LIHAT PROGRAM", x: 455, y: 933, w: 110, h: 27, fs: 12, color: "#084973", ff: "PAGKAKI" },
  { id: "I633:2212;451:70", teks: "REGISTRASI", x: 732, y: 933, w: 79, h: 27, fs: 12, color: "#084973", ff: "PAGKAKI" },
  { id: "633:307", teks: "Pekan Perayaan NEOFEST", x: 500, y: 1160, w: 280, h: 64, fs: 27, color: "#084973", ff: "PAGKAKI" },
  { id: "633:296", teks: "Pekan Eksplorasi", x: 323, y: 1382, w: 209, h: 24, fs: 23, color: "#C56F29", ff: "PAGKAKI" },
  { id: "633:301", teks: "Pekan Perayaan", x: 785, y: 1389, w: 181, h: 23, fs: 22, color: "#C56F29", ff: "PAGKAKI" },
  {
    id: "633:298",
    teks:
      "Fokus utama pada eksplorasi karya kampus, ekosistem inovasi, expo program studi,\nUKM, tenant wirausaha mahasiswa, serta aktivasi interaktif langsung di lingkungan\nkampus.",
    x: 275,
    y: 1411,
    w: 282,
    h: 100,
    fs: 14,
    color: "#000000",
    ff: "Averia Libre",
  },
  {
    id: "633:303",
    teks:
      "Panggung puncak perayaan kreasi kampus, mimbar apresiasi seni, penganugerahan\n(awarding) booth terbaik, panggung unjuk bakat ITERA Got Talent (ITGT), closing\nceremony, dan guest star.",
    x: 723,
    y: 1417,
    w: 282,
    h: 100,
    fs: 14,
    color: "#000000",
    ff: "Averia Libre",
  },
  { id: "I633:2214;460:75", teks: "SELENGKAPNYA", x: 571, y: 1730, w: 158, h: 36, fs: 18, color: "#000000", ff: "PAGKAKI" },
  { id: "633:378", teks: "EMPAT PILAR PROGRAM NEOFEST", x: 378, y: 2013, w: 524, h: 101, fs: 50, color: "#FFC20A", ff: "PAGKAKI" },
  { id: "I633:2218;464:271", teks: "wahana\nINteraktif", x: 1022, y: 2257, w: 142, h: 69, fs: 20, color: "#D8B697", ff: "PAGKAKI" },
  { id: "I633:2216;464:159", teks: "PAMERAN iNOVASI & BISNIS", x: 400, y: 2289, w: 148, h: 69, fs: 19, color: "#D8B697", ff: "PAGKAKI" },
  { id: "I633:2217;464:216", teks: "PANGGUNG \nKARYA & PERAYAAN", x: 693, y: 2312, w: 170, h: 69, fs: 19, color: "#D8B697", ff: "PAGKAKI" },
  { id: "I633:2215;464:102", teks: "PAMERAN EKOSISTEM KAMPUS", x: 92, y: 2318, w: 162, h: 69, fs: 19, color: "#D8B697", ff: "PAGKAKI" },
  {
    id: "I633:2218;464:270",
    teks: "Rangkaian mini workshop kreatif, booth interaktif, passport stamp challenge, instalasi eksperimental, serta games berhadiah.",
    x: 995,
    y: 2326,
    w: 195,
    h: 78,
    fs: 10,
    color: "#84654F",
    ff: "Averia Libre",
  },
  {
    id: "I633:2216;464:158",
    teks: "Business & Entrepreneurship Expo persembahan mahasiswa, bazar tenant, produk rintisan, dan aktivasi booth sponsor.",
    x: 386,
    y: 2359,
    w: 175,
    h: 78,
    fs: 10,
    color: "#84654F",
    ff: "Averia Libre",
  },
  {
    id: "I633:2215;464:101",
    teks: "Pameran karya mahasiswa: Expo Program Studi, Expo UKM, dan Expo Komunitas Minat Bakat",
    x: 80,
    y: 2384,
    w: 181,
    h: 78,
    fs: 11,
    color: "#84654F",
    ff: "Averia Libre",
  },
  {
    id: "I633:2217;464:215",
    teks: "Ajang kompetisi bakat ITERA Got Talent\n(ITGT), panggung kecil, mimbar seni, awarding booth, dan malam penutupan.",
    x: 670,
    y: 2388,
    w: 219,
    h: 59,
    fs: 10,
    color: "#84654F",
    ff: "Averia Libre",
  },
  { id: "633:2210", teks: "AKTIVASI SPONSOR & MITRA", x: 461, y: 2696, w: 413, h: 101, fs: 50, color: "#F3620F", ff: "PAGKAKI" },
  { id: "633:2203", teks: "MEDIA", x: 871, y: 2942, w: 102, h: 46, fs: 14, color: "#F3620F", ff: "PAGKAKI" },
  { id: "633:353", teks: "NEOFEST", x: 87, y: 16, w: 83, h: 24, fs: 20, color: "#FFFFFF", ff: "PAGKAKI" },
  { id: "633:355", teks: "KM ITERA 2026", x: 87, y: 36, w: 105, h: 12, fs: 11, color: "#F3620F", ff: "Cinzel Decorative" },
  { id: "633:358", teks: "Beranda", x: 471, y: 24, w: 45, h: 16, fs: 12, color: "#084973", ff: "Averia Libre" },
  { id: "633:360", teks: "Program", x: 546, y: 24, w: 46, h: 16, fs: 12, color: "#084973", ff: "Averia Libre" },
  { id: "633:362", teks: "Agenda", x: 622, y: 24, w: 41, h: 16, fs: 12, color: "#084973", ff: "Averia Libre" },
  { id: "633:364", teks: "Tentang", x: 693, y: 24, w: 43, h: 16, fs: 12, color: "#084973", ff: "Averia Libre" },
  { id: "633:366", teks: "Registrasi", x: 766, y: 24, w: 54, h: 16, fs: 12, color: "#084973", ff: "Averia Libre" },
  { id: "633:369", teks: "[Presensi]", x: 1118, y: 24, w: 72, h: 16, fs: 12, color: "#084973", ff: "JetBrains Mono" },
  { id: "633:337", teks: "NEOFEST", x: 150, y: 3439, w: 102, h: 24, fs: 26, color: "#FFFFFF", ff: "PAGKAKI" },
  { id: "633:339", teks: "KM ITERA 2026", x: 150, y: 3468, w: 144, h: 12, fs: 17, color: "#F3620F", ff: "Cinzel Decorative" },
  { id: "633:340", teks: "Pesta karya, kompetisi inovasi, dan parade seni tahunan mahasiswa Institut Teknologi Sumatera persembahan resmi Kabinet KM ITERA.", x: 66, y: 3508, w: 419, h: 61, fs: 12, color: "#FFFFFF", ff: "Averia Libre" },
  { id: "633:326", teks: "example@mail.com", x: 908, y: 3464, w: 259, h: 27, fs: 12, color: "#FFFFFF", ff: "Averia Libre" },
  { id: "633:329", teks: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolor sit amet consectetur adipiscing elit quisque faucibus.", x: 907, y: 3507, w: 327, h: 32, fs: 12, color: "#FFFFFF", ff: "Averia Libre" },
  { id: "I633:330;253:174", teks: "@xxx", x: 705, y: 3465, w: 163, h: 30, fs: 12, color: "#FFFFFF", ff: "Averia Libre" },
  { id: "I633:331;253:188", teks: "08123456789", x: 705, y: 3511, w: 199, h: 27, fs: 12, color: "#FFFFFF", ff: "Averia Libre" },
  { id: "633:2200", teks: "PARTNER", x: 886, y: 2977, w: 73, h: 25, fs: 12, color: "#F3620F", ff: "PAGKAKI" },
];
