import Image from "next/image";

type MitraSponsorItem = {
  label: string;
  slot?: string;
  image: string;
  lebar: number;
  tinggi: number;
  alt: string;
};

type MitraSponsorTier = {
  id: string;
  label: string;
  keterangan?: string;
  gap: string;
  itemKelas: string;
  items: MitraSponsorItem[];
};

const PLACEHOLDER = "/images/sponsor-placeholder.svg";

const DATA: MitraSponsorTier[] = [
  {
    id: "utama",
    label: "TIER UTAMA",
    keterangan: "[SLOT TERBATAS]",
    gap: "gap-4",
    itemKelas: "h-24",
    items: [
      { label: "[Logo Sponsor Utama 01]", slot: "SLOT_TIER_UTAMA_A", image: PLACEHOLDER, lebar: 120, tinggi: 40, alt: "[Logo Sponsor Utama 01]" },
      { label: "[Logo Sponsor Utama 02]", slot: "SLOT_TIER_UTAMA_B", image: PLACEHOLDER, lebar: 120, tinggi: 40, alt: "[Logo Sponsor Utama 02]" },
      { label: "[Logo Sponsor Utama 03]", slot: "SLOT_TIER_UTAMA_C", image: PLACEHOLDER, lebar: 120, tinggi: 40, alt: "[Logo Sponsor Utama 03]" },
    ],
  },
  {
    id: "pendukung",
    label: "TIER PENDUKUNG",
    keterangan: "[OFFICIAL PARTNER]",
    gap: "gap-3",
    itemKelas: "h-16",
    items: [
      { label: "[Logo Sponsor 01]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 01]" },
      { label: "[Logo Sponsor 02]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 02]" },
      { label: "[Logo Sponsor 03]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 03]" },
      { label: "[Logo Sponsor 04]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 04]" },
      { label: "[Logo Sponsor 05]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 05]" },
      { label: "[Logo Sponsor 06]", image: PLACEHOLDER, lebar: 80, tinggi: 24, alt: "[Logo Sponsor 06]" },
    ],
  },
  {
    id: "media",
    label: "MEDIA PARTNER",
    keterangan: "[PUBLIKASI & SIARAN]",
    gap: "gap-2",
    itemKelas: "h-12",
    items: [
      { label: "[Media 01]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 01]" },
      { label: "[Media 02]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 02]" },
      { label: "[Media 03]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 03]" },
      { label: "[Media 04]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 04]" },
      { label: "[Media 05]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 05]" },
      { label: "[Media 06]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 06]" },
      { label: "[Media 07]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 07]" },
      { label: "[Media 08]", image: PLACEHOLDER, lebar: 64, tinggi: 16, alt: "[Media 08]" },
    ],
  },
];

const TIER_VARIAN: Record<string, { labelKelas: string; borderKelas: string }> = {
  utama: { labelKelas: "bg-neofest-kuning text-white", borderKelas: "border-neofest-kuning" },
  pendukung: { labelKelas: "bg-neofest-aksen text-white", borderKelas: "border-neofest-aksen" },
  media: { labelKelas: "bg-neofest-hijau text-white", borderKelas: "border-neofest-hijau" },
};

export function MitraSponsor() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col gap-4 mb-12">
          <h2 className="text-neofest-utama text-3xl font-bold tracking-tight">
            Mitra &amp; Sponsor
          </h2>
          <p className="text-neofest-abu-teks">
            Entitas korporasi, institusi pemerintah, industri kreatif, dan media
            partner yang mendukung terselenggaranya NEOFEST ITERA 2025.
          </p>
          <span className="inline-flex items-center gap-1 rounded border border-neofest-aksen px-3 py-1 text-xs font-medium text-neofest-aksen">
            Status: Slot Kemitraan Terbuka
          </span>
        </div>

        {DATA.map((tier) => {
          const varian = TIER_VARIAN[tier.id];
          return (
            <section key={tier.id} className="mb-16">
              <div className="flex items-center gap-2 mb-6">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-bold uppercase tracking-tighter ${varian.labelKelas}`}
                >
                  {tier.label}
                </span>
                {tier.keterangan && (
                  <span className="text-xs font-medium text-neofest-abu-teks">
                    {tier.keterangan}
                  </span>
                )}
              </div>
              <ul className={`flex flex-wrap justify-center ${tier.gap}`}>
                {tier.items.map((item) => (
                  <li key={item.label} className={tier.itemKelas}>
                    <div className="flex h-full w-full items-center justify-center rounded border border-border bg-neofest-section">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={item.lebar}
                        height={item.tinggi}
                        className="object-contain"
                      />
                    </div>
                    <p className="mt-1 text-[10px] font-medium text-neofest-utama text-center leading-none">
                      {item.label}
                    </p>
                    {item.slot && (
                      <p
                        key={`${item.label}-slot`}
                        className="mt-1 text-[10px] text-neofest-abu-teks text-center"
                      >
                        {item.slot}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="mt-12 rounded-lg border border-border bg-neofest-section p-6">
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-neofest-utama">
              Tertarik Menjadi Mitra Resmi NEOFEST 2025?
            </p>
            <p className="text-sm text-neofest-abu-teks">
              Hubungi Divisi Kemitraan & Sponsorship Kabinet KM ITERA untuk
              proposal paket kolaborasi.
            </p>
            <a
              href="/proposal-sponsor.pdf"
              download
              className="mt-4 inline-flex items-center justify-center rounded bg-neofest-utama px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neofest-utama/90"
            >
              Unduh Proposal Sponsor [PDF]
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
