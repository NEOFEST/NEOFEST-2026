export type TahapPekanAcara = {
  nomor: number;
  judul: string;
  deskripsi: string;
  /** Posisi kartu (260×175) di kanvas Figma 1280×2240 */
  x: number;
  y: number;
  ukuranJudulFs?: number;
};

export type RundownPekan = {
  judul: string;
  subjudul: string;
  /** Posisi kolom (440px) di kanvas Figma 1280×2240 */
  x: number;
  y: number;
  w: number;
  agenda: string[];
};

export type MomenPenting = {
  judul: [string, string];
  deskripsi: string;
  gambar: string;
  warnaJudul: string;
  /** Posisi kartu (328×231) di kanvas Figma 1280×2240 */
  x: number;
  y: number;
};

export const TAHAP_PEKAN_ACARA: TahapPekanAcara[] = [
  {
    nomor: 1,
    judul: "PRA EVENT",
    deskripsi: "Pembukaan resmi dan kick off dua pekan acara.",
    x: 182,
    y: 742,
  },
  {
    nomor: 2,
    judul: "PEMBUKAAN",
    deskripsi: "Pembukaan resmi dan kick-off dua pekan acara",
    x: 441,
    y: 788,
  },
  {
    nomor: 3,
    judul: "IIBFE",
    deskripsi: "Pembukaan resmi dan kick-off dua pekan acara",
    x: 696,
    y: 812,
  },
  {
    nomor: 4,
    judul: "ITGT",
    deskripsi: "Ajang kompetisi kreativitas dan talenta mahasiswa",
    x: 902,
    y: 925,
  },
  {
    nomor: 5,
    judul: "WORKSHOP",
    deskripsi: "Sesi berbagi ilmu, praktik, dan pengembangan diri",
    x: 641,
    y: 979,
  },
  {
    nomor: 6,
    judul: "BOOTH INTERAKTIF",
    deskripsi: "Coba, mainkan, dan rasakan berbagai karya inovatif",
    x: 394,
    y: 1025,
    ukuranJudulFs: 18.5,
  },
  {
    nomor: 7,
    judul: "PENUTUPAN",
    deskripsi: "Puncak perayaan, apresiasi, dan penutupan NEOFEST",
    x: 203,
    y: 1139,
  },
];

export const RUNDOWN_PEKAN: RundownPekan[] = [
  {
    judul: "Pekan 1",
    subjudul: "(Eksplorasi & Persiapan)",
    x: 160,
    y: 1462,
    w: 440,
    agenda: [
      "Pra-Event & rangkaian pemanasan",
      "Pembukaan resmi NEOFEST",
      "Workshop seri awal",
      "Persiapan & showcase awal IIBFE dan ITGT",
    ],
  },
  {
    judul: "Pekan 2",
    subjudul: "(Puncak & Perayaan)",
    x: 680,
    y: 1462,
    w: 440,
    agenda: [
      "Pelaksanaan utama IIBFE",
      "Babak utama ITGT",
      "Workshop lanjutan",
      "Booth interaktif & aktivitas publik",
      "Penutupan dan apresiasi",
    ],
  },
];

export const MOMEN_PENTING: MomenPenting[] = [
  {
    judul: ["PEMBUKAAN", "NEOFEST"],
    deskripsi: "Awal perjalanan dua pekan\npenuh kreativitas!",
    gambar: "/agenda/momen-pembukaan.svg",
    warnaJudul: "text-[#084973]",
    x: 124,
    y: 1916,
  },
  {
    judul: ["PUNCAK", "IIBFE & ITGT"],
    deskripsi: "Sajian utama inovasi, ide bisnis,\ndan dua talenta mahasiswa",
    gambar: "/agenda/momen-puncak.svg",
    warnaJudul: "text-[#084973]",
    x: 476,
    y: 1916,
  },
  {
    judul: ["PENUTUPAN &", "APRESIASI"],
    deskripsi: "Rayakan bersama seluruh\npencapaian NEOFEST!",
    gambar: "/agenda/momen-penutupan.svg",
    warnaJudul: "text-[#B83B00]",
    x: 828,
    y: 1916,
  },
];
