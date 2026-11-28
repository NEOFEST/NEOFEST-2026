export type AgendaAccent = "navy" | "orange" | "gold";

export type AgendaHeroLetter = {
  readonly char: string;
  readonly accent: AgendaAccent;
};

export type AgendaStopPosition = {
  /** Persentase horizontal (0-100) pada kanvas roadmap desktop */
  readonly left: number;
  /** Persentase vertikal (0-100) pada kanvas roadmap desktop */
  readonly top: number;
};

export type AgendaStop = {
  readonly number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  readonly id: string;
  readonly title: string;
  readonly desc: string;
  readonly desktopPos: AgendaStopPosition;
};

export type AgendaRundownWeek = {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly items: readonly string[];
};

export type AgendaMomentTone = "warm" | "peach" | "sky";

export type AgendaMoment = {
  readonly id: string;
  readonly title: string;
  readonly desc: string;
  readonly tone: AgendaMomentTone;
  readonly titleAccent: "navy" | "orange";
};

export type AgendaContent = {
  readonly hero: {
    readonly letters: readonly AgendaHeroLetter[];
    readonly titleText: string;
    readonly subtitle: string;
  };
  readonly roadmap: {
    readonly titleFirst: string;
    readonly titleSecond: string;
    readonly subtitle: string;
    readonly stops: readonly AgendaStop[];
  };
  readonly rundown: {
    readonly titleFirst: string;
    readonly titleSecond: string;
    readonly weeks: readonly AgendaRundownWeek[];
  };
  readonly moments: {
    readonly titleFirst: string;
    readonly titleSecond: string;
    readonly banner: string;
    readonly items: readonly AgendaMoment[];
  };
};

export const agendaHero: AgendaContent["hero"] = {
  titleText: "AGENDA",
  letters: [
    { char: "A", accent: "navy" },
    { char: "G", accent: "orange" },
    { char: "E", accent: "navy" },
    { char: "N", accent: "gold" },
    { char: "D", accent: "orange" },
    { char: "A", accent: "navy" },
  ],
  subtitle:
    "Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi, dan perayaan inovasi di NEOFEST!",
};

export const agendaRoadmapStops: readonly AgendaStop[] = [
  {
    number: 1,
    id: "pra-event",
    title: "PRA EVENT",
    desc: "Pembukaan resmi dan kick off dua pekan acara.",
    desktopPos: { left: 24, top: 23.5 },
  },
  {
    number: 2,
    id: "pembukaan",
    title: "PEMBUKAAN",
    desc: "Pembukaan resmi dan kick-off dua pekan acara",
    desktopPos: { left: 44.5, top: 30 },
  },
  {
    number: 3,
    id: "iibfe",
    title: "IIBFE",
    desc: "Pembukaan resmi dan kick-off dua pekan acara",
    desktopPos: { left: 64.5, top: 34 },
  },
  {
    number: 4,
    id: "itgt",
    title: "ITGT",
    desc: "Ajang kompetisi kreativitas dan talenta mahasiswa",
    desktopPos: { left: 87, top: 44.5 },
  },
  {
    number: 5,
    id: "workshop",
    title: "WORKSHOP",
    desc: "Sesi berbagi ilmu, praktik, dan pengembangan diri",
    desktopPos: { left: 60.5, top: 55 },
  },
  {
    number: 6,
    id: "booth-interaktif",
    title: "BOOTH INTERAKTIF",
    desc: "Coba, mainkan, dan rasakan berbagai karya inovatif",
    desktopPos: { left: 40.5, top: 61 },
  },
  {
    number: 7,
    id: "penutupan",
    title: "PENUTUPAN",
    desc: "Puncak perayaan, apresiasi, dan penutupan NEOFEST",
    desktopPos: { left: 24.5, top: 74.5 },
  },
];

export const agendaRundownWeeks: readonly AgendaRundownWeek[] = [
  {
    id: "pekan-1",
    label: "Pekan 1",
    subtitle: "(Eksplorasi & Persiapan)",
    items: [
      "Pra-Event & rangkaian pemanasan",
      "Pembukaan resmi NEOFEST",
      "Workshop seri awal",
      "Persiapan & showcase awal IIBFE dan ITGT",
    ],
  },
  {
    id: "pekan-2",
    label: "Pekan 2",
    subtitle: "(Puncak & Perayaan)",
    items: [
      "Pelaksanaan utama IIBFE",
      "Babak utama ITGT",
      "Workshop lanjutan",
      "Booth interaktif & aktivitas publik",
      "Penutupan dan apresiasi",
    ],
  },
];

export const agendaMomentItems: readonly AgendaMoment[] = [
  {
    id: "pembukaan-neofest",
    title: "PEMBUKAAN NEOFEST",
    desc: "Awal perjalanan dua pekan penuh kreativitas!",
    tone: "warm",
    titleAccent: "navy",
  },
  {
    id: "puncak-iibfe-itgt",
    title: "PUNCAK IIBFE & ITGT",
    desc: "Sajian utama inovasi, ide bisnis, dan dua talenta mahasiswa",
    tone: "peach",
    titleAccent: "navy",
  },
  {
    id: "penutupan-apresiasi",
    title: "PENUTUPAN & APRESIASI",
    desc: "Rayakan bersama seluruh pencapaian NEOFEST!",
    tone: "sky",
    titleAccent: "orange",
  },
];

export const agenda: AgendaContent = {
  hero: agendaHero,
  roadmap: {
    titleFirst: "PEKAN",
    titleSecond: "ACARA",
    subtitle:
      "Rangkaian agenda utama NEOFEST selama dua pekan, dari pembukaan hingga penutupan",
    stops: agendaRoadmapStops,
  },
  rundown: {
    titleFirst: "RUNDOWN",
    titleSecond: "PEKAN",
    weeks: agendaRundownWeeks,
  },
  moments: {
    titleFirst: "MOMEN",
    titleSecond: "PENTING",
    banner: "Jangan lewatkan hari-hari spesial berikut!",
    items: agendaMomentItems,
  },
};
