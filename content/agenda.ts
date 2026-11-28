export type TahapPekanAcara = {
  nomor: number;
  judul: string;
  deskripsi: string;
  /** Posisi kartu (260×175) di kanvas Figma 1280×2240 */
  posisi: string;
  ukuranJudul?: string;
};

export type RundownPekan = {
  judul: string;
  subjudul: string;
  /** Posisi kolom (440px) di kanvas Figma 1280×2240 */
  posisiFrame: string;
  agenda: string[];
};

export type MomenPenting = {
  judul: [string, string];
  deskripsi: string;
  gambar: string;
  warnaJudul: string;
  /** Posisi kartu (328×231) di kanvas Figma 1280×2240 */
  posisi: string;
};

export const TAHAP_PEKAN_ACARA: TahapPekanAcara[] = [
  {
    nomor: 1,
    judul: "PRA EVENT",
    deskripsi: "Pembukaan resmi dan kick off dua pekan acara.",
    posisi: "xl:left-[182px] xl:top-[742px]",
  },
  {
    nomor: 2,
    judul: "PEMBUKAAN",
    deskripsi: "Pembukaan resmi dan kick-off dua pekan acara",
    posisi: "xl:left-[441px] xl:top-[788px]",
  },
  {
    nomor: 3,
    judul: "IIBFE",
    deskripsi: "Pembukaan resmi dan kick-off dua pekan acara",
    posisi: "xl:left-[696px] xl:top-[812px]",
  },
  {
    nomor: 4,
    judul: "ITGT",
    deskripsi: "Ajang kompetisi kreativitas dan talenta mahasiswa",
    posisi: "xl:left-[902px] xl:top-[925px]",
  },
  {
    nomor: 5,
    judul: "WORKSHOP",
    deskripsi: "Sesi berbagi ilmu, praktik, dan pengembangan diri",
    posisi: "xl:left-[641px] xl:top-[979px]",
  },
  {
    nomor: 6,
    judul: "BOOTH INTERAKTIF",
    deskripsi: "Coba, mainkan, dan rasakan berbagai karya inovatif",
    posisi: "xl:left-[394px] xl:top-[1025px]",
    ukuranJudul: "text-[18.5px]",
  },
  {
    nomor: 7,
    judul: "PENUTUPAN",
    deskripsi: "Puncak perayaan, apresiasi, dan penutupan NEOFEST",
    posisi: "xl:left-[203px] xl:top-[1139px]",
  },
];

export const RUNDOWN_PEKAN: RundownPekan[] = [
  {
    judul: "Pekan 1",
    subjudul: "(Eksplorasi & Persiapan)",
    posisiFrame: "xl:left-[160px] xl:top-[1462px] xl:w-[440px]",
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
    posisiFrame: "xl:left-[680px] xl:top-[1462px] xl:w-[440px]",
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
    posisi: "xl:left-[124px] xl:top-[1916px]",
  },
  {
    judul: ["PUNCAK", "IIBFE & ITGT"],
    deskripsi: "Sajian utama inovasi, ide bisnis,\ndan dua talenta mahasiswa",
    gambar: "/agenda/momen-puncak.svg",
    warnaJudul: "text-[#084973]",
    posisi: "xl:left-[476px] xl:top-[1916px]",
  },
  {
    judul: ["PENUTUPAN &", "APRESIASI"],
    deskripsi: "Rayakan bersama seluruh\npencapaian NEOFEST!",
    gambar: "/agenda/momen-penutupan.svg",
    warnaJudul: "text-[#F3620F]",
    posisi: "xl:left-[828px] xl:top-[1916px]",
  },
];
