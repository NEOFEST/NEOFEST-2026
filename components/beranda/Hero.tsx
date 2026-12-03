import Link from "next/link";

import { acara } from "@/content/acara";

type MetaItem = {
  label: string;
  value: string;
};

type CTA = {
  label: string;
  href: string;
  variant: "utama" | "aksen";
};

const KATEGORI = "[FESTIVAL PUNCAK KABINET KM ITERA 2024/2025]";

const JUDUL = "NEOFEST";

const TAGLINE = [
  { teks: "Jelajahi, Ciptakan dan Rayakan ", kelas: "font-semibold text-white/70" },
  { teks: "(Explore, Create, Celebrate)", kelas: "font-normal text-blue-400" },
];

const DESKRIPSI =
  "Perayaan kulminasi kolaborasi, kreativitas, pameran inovasi multidisiplin, dan malam apresiasi karya seluruh entitas civitas akademika Institut Teknologi Sumatera persembahan resmi Keluarga Mahasiswa (KM) ITERA.";

const TOMBOL_CTA: CTA[] = [
  {
    label:
      acara.fase === "pre-event" ? "Daftar Kegiatan" : "Presensi Kehadiran",
    href: acara.fase === "pre-event" ? "/program" : "/presensi",
    variant: "utama",
  },
  { label: "Pelajari Festival", href: "/tentang", variant: "aksen" },
];

const META_JADWAL: MetaItem[] = [
  { label: "STATUS JADWAL", value: "[Menunggu Konfirmasi]" },
  { label: "LOKASI KAMPUS", value: "Kampus ITERA Mandiri" },
  { label: "PARTISIPAN", value: "Seluruh Civitas & Umum" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-judul"
      className="bg-neofest-utama border-b-4 border-neofest-aksen py-20 px-6 text-white"
    >
      <div className="mx-auto max-w-[1280px] grid gap-12 items-start md:grid-cols-12">
        <div className="col-span-12 md:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-2 rounded border border-neofest-kuning bg-neofest-footer text-neofest-kuning text-xs font-mono font-medium uppercase tracking-wider px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-neofest-kuning" aria-hidden="true" />
            {KATEGORI}
          </span>

          <h1 id="hero-judul" className="text-5xl font-mono font-bold tracking-tight">
            {JUDUL}
          </h1>

          <p className="text-xl leading-relaxed">
            {TAGLINE.map((bagian, i) => (
              <span key={i} className={bagian.kelas}>
                {bagian.teks}
              </span>
            ))}
          </p>

          <p className="text-base text-white/70 leading-relaxed max-w-lg">
            {DESKRIPSI}
          </p>

          <div className="flex flex-wrap gap-4 items-end">
            {TOMBOL_CTA.map((tombol) => {
              const isUtama = tombol.variant === "utama";
              return (
                <Link
                  key={tombol.label}
                  href={tombol.href}
                  className={`rounded px-4 py-2 text-xs font-mono font-medium transition-colors ${
                    isUtama
                      ? "bg-neofest-oranye text-white hover:bg-neofest-oranye/90"
                      : "bg-neofest-kuning text-neofest-utama hover:bg-neofest-kuning/90"
                  }`}
                >
                  {tombol.label}
                </Link>
              );
            })}
            <span className="inline-flex items-center gap-1 rounded border border-dashed border-neofest-kuning text-neofest-kuning text-xs font-mono font-medium px-3 py-1">
              Fase: [ Pra-Acara / Pre-Event ]
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {META_JADWAL.map((item) => (
              <div
                key={item.label}
                className="rounded border border-neofest-utama/40 bg-neofest-footer p-3"
              >
                <p className="text-xs text-white/70 font-mono uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-sm text-white font-mono">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="col-span-12 md:col-span-5 relative rounded border-2 border-dashed border-neofest-kuning bg-neofest-utama p-6">
          <span className="absolute inset-0 -z-10 w-full h-full text-neofest-kuning/20" aria-hidden="true">
            <svg className="w-full h-full" fill="none" stroke="currentColor">
              <line x1="0" y1="0" x2="100%" y2="100%" strokeWidth="1" />
              <line x1="0" y1="100%" x2="100%" y2="0" strokeWidth="1" />
            </svg>
          </span>

          <div className="flex justify-between gap-4 mb-6">
            <span className="text-neofest-kuning text-xs font-mono">
              SLOT_ASSET_HERO_01
            </span>
            <span className="text-neofest-kuning text-xs font-mono">
              [KONTEN KREATIF]
            </span>
          </div>

          <div className="mx-auto max-w-xs p-4 rounded bg-white text-neofest-utama space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-neofest-oranye" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="1" y="1" width="16" height="16" rx="2" />
                  <circle cx="5" cy="5" r="1.5" />
                  <path d="M13 3l3 6" />
                </svg>
              </span>
              <span className="text-neofest-kuning text-xs font-mono">
                [Slot Ilustrasi Doodle Tim Kreatif]
              </span>
            </div>
            <p className="text-sm font-medium">
              Identitas grafis & maskot NEOFEST KM ITERA 2025
            </p>
          </div>

          <div className="mt-6 flex justify-between gap-4 text-xs text-white/70 font-mono">
            <span>Dimensi: 1440 × 1080 px</span>
            <span>RASIO 4:3</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
