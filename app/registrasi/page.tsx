import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pendaftaran" };

type Katalog = {
  judul: string;
  kartu: {
    judul: string;
    deskripsi: string;
  }[];
};

const KATALOG_EKOSISTEM: Katalog = {
  judul: "Ekosistem & Tenant",
  kartu: [
    {
      judul: "Expo Program Studi",
      deskripsi: "Pendaftaran expo untuk menampilkan unggulan program studi.",
    },
    {
      judul: "Expo UKM",
      deskripsi: "Pendaftaran expo untuk unit kegiatan mahasiswa.",
    },
    {
      judul: "Expo Komunitas",
      deskripsi: "Pendaftaran expo untuk komunitas kampus.",
    },
    {
      judul: "Tenant IIBFE / Business Expo",
      deskripsi: "Pendaftaran tenant bisnis di expo IIBFE / Business Expo.",
    },
  ],
};

const KATALOG_PANGGUNG: Katalog = {
  judul: "Panggung & Workshop",
  kartu: [
    {
      judul: "ITERA Got Talent (ITGT)",
      deskripsi: "Pendaftaran peserta bakat ITERA Got Talent.",
    },
    {
      judul: "Small Stage",
      deskripsi: "Pendaftaran penampilkan di panggung kecil.",
    },
    {
      judul: "Mimbar Seni",
      deskripsi: "Pendaftaran penampilkan di panggung seni.",
    },
    {
      judul: "Workshop",
      deskripsi: "Pendaftaran peserta workshop.",
    },
  ],
};

export default function Registrasi() {
  return (
    <>
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-neofest-utama">
        Pendaftaran NEOFEST 2026
      </h1>

      {[
        KATALOG_EKOSISTEM,
        KATALOG_PANGGUNG,
      ].map((katalog) => (
        <section key={katalog.judul} className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-neofest-utama">
            {katalog.judul}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {katalog.kartu.map((item) => (
              <li key={item.judul} className="article-card">
                <article className="flex flex-col gap-3 rounded border border-neofest-abu bg-neofest-latar p-5">
                  <h3 className="text-lg font-semibold text-neofest-utama">
                    {item.judul}
                  </h3>
                  <p className="text-sm text-neofest-abu-teks leading-relaxed">
                    {item.deskripsi}
                  </p>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded bg-neofest-aksen px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Formulir menyusul
                  </button>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
