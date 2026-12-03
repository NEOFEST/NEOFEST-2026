type Pilar = {
  badge: string;
  tag: string;
  heading: string;
  body: string;
  slot: string;
  warna: string;
};

const PILARES: Pilar[] = [
  {
    badge: "PILAR 01",
    tag: "[EKOSISTEM]",
    heading: "Pameran Ekosistem Kampus",
    body:
      "Pameran komprehensif karya keilmuan mahasiswa: Expo Program Studi, Expo UKM, dan Expo Komunitas Minat Bakat ITERA.",
    slot: "[Slot Galeri Expo]",
    warna: "bg-neofest-hijau",
  },
  {
    badge: "PILAR 02",
    tag: "[BISNIS]",
    heading: "Pasar Inovasi & Bisnis (IIBFE)",
    body:
      "Business & Entrepreneurship Expo persembahan mahasiswa, bazar tenant komersial, produk rintisan, dan aktivasi booth sponsor.",
    slot: "[Slot Denah Bazar]",
    warna: "bg-neofest-oranye",
  },
  {
    badge: "PILAR 03",
    tag: "[PANGGUNG]",
    heading: "Panggung Karya & Perayaan",
    body:
      "Ajang kompetisi bakat ITERA Got Talent (ITGT), panggung kecil (Small Stage), mimbar ekspresi seni bebas, awarding booth, dan malam penutupan.",
    slot: "[Slot Panggung ITGT]",
    warna: "bg-neofest-utama",
  },
  {
    badge: "PILAR 04",
    tag: "[INTERAKTIF]",
    heading: "Wahana Interaktif",
    body:
      "Rangkaian mini workshop kreatif, booth interaktif prodi, passport stamp challenge, instalasi eksperimental, serta games berhadiah.",
    slot: "[Slot Wahana Paspor]",
    warna: "bg-neofest-aksen",
  },
];

export function EmpatPilar() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-2 text-xs uppercase tracking-wider text-neofest-utama font-semibold">
          [ARSITEKTUR PROGRAM FESTIVAL]
        </p>
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-neofest-utama">
          Empat Pilar Program NEOFEST
        </h2>
        <p className="mb-12 max-w-2xl text-neofest-utama leading-relaxed">
          Pilar terintegrasi yang mewadahi ragam aktivitas eksplorasi karya sains,
          unjuk wirausaha, pentas seni, dan pengalaman interaktif pengunjung.
        </p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PILARES.map((pilar) => (
            <li key={pilar.tag} className="relative flex flex-col rounded-xl border border-neofest-latar bg-neofest-latar p-6">
              <span
                className={`inline-block mb-1 px-2 py-0.5 rounded text-xs font-bold text-white ${pilar.warna}`}
              >
                {pilar.badge}
              </span>
              <span className="mb-3 text-xs uppercase tracking-wider text-neofest-utama font-medium">
                {pilar.tag}
              </span>
              <h3 className="mb-2 text-lg font-bold text-neofest-utama">
                {pilar.heading}
              </h3>
              <p className="mb-4 text-sm text-neofest-utama leading-relaxed">
                {pilar.body}
              </p>
              <div className="mb-4 flex h-12 items-center rounded border border-neofest-aksen bg-white text-neofest-aksen text-xs font-medium px-3">
                {pilar.slot}
              </div>
              <a
                href="/program"
                className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-neofest-utama hover:underline transition"
              >
                Lihat Program <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
