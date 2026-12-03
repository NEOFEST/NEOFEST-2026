import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

type ItemAgenda = {
  teks: string;
  teksTebal?: string;
  konfirmasi?: boolean;
  konfirmasiWarna?: "aksen" | "merah" | "hijau";
};

type Pekan = {
  judul: string;
  singkat: string;
  hari: string;
  deskripsi: string;
  warna: "aksen" | "hijau";
  agenda: ItemAgenda[];
  tanggal: string;
  status: string;
};

const PEKAN: Pekan[] = [
  {
    judul: "Pekan Eksplorasi",
    singkat: "PEKAN 01 • EKSPLORASI",
    hari: "Hari: Sabtu & Minggu",
    deskripsi:
      "Fokus utama pada eksplorasi karya kampus, ekosistem inovasi, expo program studi,\nUKM, tenant wirausaha mahasiswa, serta aktivasi interaktif langsung di lingkungan kampus.",
    warna: "hijau",
    agenda: [
      { teks: "Expo Program Studi se-ITERA (Multi-Fakultas)", konfirmasi: true },
      { teks: "Bazar Wirausaha Mahasiswa & Tenant Bisnis", konfirmasi: true },
      { teks: "Pameran Komunitas & Wahana Interaktif", konfirmasi: true },
    ],
    tanggal: "[Tanggal & Waktu belum ditentukan - Menunggu Konfirmasi]",
    status: "STATUS: TBD",
  },
  {
    judul: "Pekan Perayaan",
    singkat: "PEKAN 02 • PERAYAAN",
    hari: "Hari: Sabtu & Minggu",
    deskripsi:
      "Panggung puncak perayaan kreasi kampus, mimbar apresiasi seni, penganugerahan (awarding) booth terbaik, panggung unjuk bakat ITERA Got Talent (ITGT), closing ceremony, dan guest star.",
    warna: "aksen",
    agenda: [
      { teks: "Panggung Karya Musik & Final ITGT (ITERA Got Talent)", konfirmasi: true },
      { teks: "Malam Awarding Booth & Kontributor Terbaik", konfirmasi: true },
      {
        teks: "Penampilan Bintang Tamu ",
        teksTebal: "[Perlu Konfirmasi]",
        konfirmasi: true,
        konfirmasiWarna: "merah",
      },
    ],
    tanggal: "[Tanggal & Waktu belum ditentukan - Menunggu Konfirmasi]",
    status: "STATUS: TBD",
  },
];

const WARNA_KELAS: Record<Pekan["warna"], { bg: string; border: string; teks: string }> = {
  aksen: { bg: "bg-neofest-aksen", border: "border-neofest-aksen", teks: "text-neofest-aksen" },
  hijau: { bg: "bg-neofest-hijau", border: "border-neofest-hijau", teks: "text-neofest-hijau" },
};

function konfirmasiKlas(w?: ItemAgenda["konfirmasiWarna"]): string {
  switch (w) {
    case "aksen":
      return "text-neofest-aksen";
    case "merah":
      return "text-neofest-merah";
    default:
      return "text-neofest-hijau";
  }
}

export function DuaPekan() {
  return (
    <section
      aria-labelledby="dua-pekan-judul"
      className="bg-neofest-section border-b-2 border-neofest-abu py-16"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section header */}
        <div className="grid gap-8 items-start">
          <div className="flex flex-col gap-1.5 border-b-2 border-neofest-aksen pb-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 shrink-0 text-neofest-aksen" aria-hidden="true" />
              <span className="font-mono font-medium text-xs uppercase tracking-wider text-neofest-aksen">
                [PETA RANGKAIAN AGENDA]
              </span>
            </div>
            <h2
              id="dua-pekan-judul"
              className="font-mono font-medium text-3xl leading-9 tracking-tight text-neofest-utama"
            >
              Dua Pekan NEOFEST
            </h2>
            <p className="text-sm text-neofest-abu-teks leading-6 whitespace-pre-line">
              Struktur dua fase akhir pekan festival yang mengolaborasikan pameran karya akademik dan
              panggung selebrasi kemahasiswaan.
            </p>
          </div>
          <div className="flex items-end gap-2">
            <Link
              href="/agenda"
              className="inline-flex items-center gap-2 rounded border-2 border-neofest-utama bg-white px-4 py-2 font-mono font-medium text-xs text-neofest-utama transition-colors hover:bg-neofest-utama hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neofest-utama"
            >
              Lihat Jadwal Lengkap
              <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Kartu pekan */}
        <div className="flex flex-col gap-8 md:flex-row md:gap-6 justify-center">
          {PEKAN.map((pekan) => {
            const w = WARNA_KELAS[pekan.warna];
            return (
              <article
                key={pekan.judul}
                className={cn(
                  "rounded border-2 bg-white shadow-sm flex flex-col w-full max-w-[460px]",
                  w.border,
                )}
              >
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between pb-3">
                    <div className={cn("flex items-center gap-2 rounded px-2 py-0.5 text-white font-mono font-medium text-xs uppercase tracking-wider shrink-0", w.bg)}>
                      {pekan.singkat}
                    </div>
                    <span className="font-mono font-medium text-xs text-neofest-abu-teks">
                      {pekan.hari}
                    </span>
                  </div>
                  <h3 className="font-mono font-medium text-xl leading-7 text-neofest-utama">
                    {pekan.judul}
                  </h3>
                  <p className="text-sm text-neofest-abu-teks leading-6 whitespace-pre-line">
                    {pekan.deskripsi}
                  </p>
                  <div className={cn("rounded border border-dashed bg-neofest-abu p-4", w.border)}>
                    <p className={cn("font-mono font-medium text-xs uppercase tracking-wider shrink-0", w.teks)}>
                      KOMPONEN AGENDA TERKONFIRMASI:
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {pekan.agenda.map((item) => (
                        <li key={item.teks} className="flex items-start gap-2">
                          {item.konfirmasi && (
                            <span className={cn("font-mono font-medium text-xs shrink-0", konfirmasiKlas(item.konfirmasiWarna))}>
                              [✓]
                            </span>
                          )}
                          <p className="text-xs text-neofest-abu-teks leading-relaxed">
                            {item.teks}
                            {item.teksTebal && (
                              <span className="font-bold">{item.teksTebal}</span>
                            )}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-auto rounded-b-lg bg-neofest-abu border-t-2 border-neofest-abu p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 shrink-0 text-neofest-utama" aria-hidden="true" />
                    <p className="font-mono text-xs text-neofest-utama leading-relaxed">
                      {pekan.tanggal}
                    </p>
                  </div>
                  <span className="rounded border border-neofest-kuning bg-neofest-kuning px-2 py-0.5 font-mono font-medium text-xs uppercase tracking-wider text-neofest-utama">
                    {pekan.status}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
