// Data halaman Program. Diisi tim konten; bisa dipakai ulang oleh Beranda (/).
// Komponen tampilan di app/program tidak perlu diubah saat teks/daftar diperbarui.

export type ProgramLayout =
  | "left-with-cta-waves"
  | "center-subtitle"
  | "center-two-columns"
  | "left-after-wave";

export type ProgramAccent = "navy" | "orange" | "green" | "teal";

export type ProgramLink = {
  readonly label: string;
  readonly href: string;
};

export type ProgramCta = ProgramLink & {
  readonly underline: boolean;
  readonly accent?: ProgramAccent;
};

export type ProgramColumn = {
  readonly heading: string;
  readonly items: readonly string[];
};

export type ProgramPillar = {
  readonly id: string;
  readonly layout: ProgramLayout;
  readonly accent: ProgramAccent;
  readonly subHeadingAccent: ProgramAccent;
  readonly titleLines: readonly string[];
  readonly subtitle?: string;
  readonly desc: string;
  readonly columns: readonly ProgramColumn[];
  readonly cta: ProgramCta;
};

export type ProgramHeroContent = {
  readonly eyebrow: string;
  readonly titleMain: string;
  readonly titleAccent: string;
  readonly description: string;
};

export type ProgramIntroContent = {
  readonly heading: string;
  readonly taglines: readonly string[];
};

export type ProgramClosingContent = {
  readonly titleLines: readonly string[];
  readonly desc: string;
  readonly primaryCta: ProgramLink;
  readonly secondaryCta: ProgramLink;
};

export type ProgramContent = {
  readonly hero: ProgramHeroContent;
  readonly intro: ProgramIntroContent;
  readonly pillars: readonly ProgramPillar[];
  readonly closing: ProgramClosingContent;
};

export const programPillars: readonly ProgramPillar[] = [
  {
    id: "ekosistem-kampus",
    layout: "left-with-cta-waves",
    accent: "navy",
    subHeadingAccent: "green",
    titleLines: ["Pameran", "Ekosistem Kampus"],
    desc: "Pameran internal kampus melalui Expo Program Studi, Expo UKM, dan Expo Komunitas. Target keterlibatan masing-masing elemen kampus: 80%.",
    columns: [
      {
        heading: "Apa yang Bisa Dijelajahi?",
        items: ["Expo Program Studi", "Expo UKM", "Expo Komunitas"],
      },
    ],
    cta: {
      label: "Daftarkan Booth",
      href: "/registrasi?program=booth",
      underline: false,
      accent: "green",
    },
  },
  {
    id: "iibfe",
    layout: "center-subtitle",
    accent: "navy",
    subHeadingAccent: "orange",
    titleLines: ["Pasar Inovasi & Bisnis (IIBFE)"],
    subtitle: "ITERA Innovation, Business and Food Expo",
    desc: "Pameran produk dan layanan perusahaan, peluang kerja, tenant wirausaha/kuliner, serta aktivasi sponsor. Dari ide mahasiswa menjadi pengalaman nyata.",
    columns: [
      {
        heading: "Temukan di Sini",
        items: [
          "Business & Entrepreneurship Expo",
          "Tenant IIBFE (kuliner dan kewirausahaan)",
          "Aktivasi Sponsor",
        ],
      },
    ],
    cta: {
      label: "Daftar Tenant IIBFE",
      href: "/registrasi?program=tenant-iibfe",
      underline: false,
      accent: "orange",
    },
  },
  {
    id: "panggung-karya",
    layout: "center-two-columns",
    accent: "navy",
    subHeadingAccent: "orange",
    titleLines: ["Panggung Karya", "& Perayaan"],
    desc: "Kompetisi talenta, pertunjukan dan apresiasi seni mahasiswa: ITGT, Small Stage, Mimbar Seni UKM/Komunitas Seni, serta rangkaian pembukaan hingga penutupan NEOFEST.",
    columns: [
      {
        heading: "Tampil & Berkarya",
        items: [
          "ITERA Got Talent (ITGT)",
          "Small Stage",
          "Mimbar Seni — UKM/Komunitas Seni",
          "Grand Opening",
        ],
      },
      {
        heading: "Rayakan Bersama",
        items: [
          "Awarding Best Booth IIBFE",
          "Closing Ceremony",
          "Guest Star eksternal",
        ],
      },
    ],
    cta: {
      label: "Daftar ITGT Stage",
      href: "/registrasi?program=itgt",
      underline: true,
    },
  },
  {
    id: "wahana-interaktif",
    layout: "left-after-wave",
    accent: "navy",
    subHeadingAccent: "teal",
    titleLines: ["Wahana Interaktif"],
    desc: "Workshop sesuai minat dan keahlian, serta Booth Interaktif yang menghadirkan games dan challenge untuk melibatkan pengunjung secara langsung.",
    columns: [
      {
        heading: "Coba. Belajar. Main!",
        items: ["Workshop", "Booth Interaktif", "Games & Challenge"],
      },
    ],
    cta: {
      label: "Ikuti Workshop",
      href: "/registrasi?program=workshop",
      underline: true,
      accent: "teal",
    },
  },
];

export const program: ProgramContent = {
  hero: {
    eyebrow: "Saatnya Jelajahi",
    titleMain: "Program",
    titleAccent: "Neofest",
    description:
      "Empat pilar utama NEOFEST yang mengintegrasikan pameran mahasiswa, panggung apresiasi seni pertunjukkan, dan wahana eksplorasi interaktif",
  },
  intro: {
    heading: "Pilih Duniamu!",
    taglines: ["Empat Program", "Empat Pengalaman", "Satu Neofest"],
  },
  pillars: programPillars,
  closing: {
    titleLines: ["Ikut Jadi Bagian", "Dari Neofest!"],
    desc: "Pamerkan karya, bangun inovasi, tunjukkan bakat, dan ikuti pengalaman baru. Pilih program yang sesuai dengan minatmu.",
    primaryCta: {
      label: "Menuju Registrasi",
      href: "/registrasi",
    },
    secondaryCta: {
      label: "Lihat Empat Pilar",
      href: "#empat-pilar",
    },
  },
};

export const programClosing: ProgramClosingContent = program.closing;
