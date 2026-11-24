import Link from "next/link";
import { ArrowRight } from "lucide-react";

type AsetSlot = {
  id: string;
  label: string;
  border: string;
  fill: string;
  text: string;
};

const ASETS: readonly AsetSlot[] = [
  {
    id: "aset-01",
    label: "[ASET_01]",
    border: "border-2 border-dashed border-neofest-abu-teks/40",
    fill: "bg-neofest-utama",
    text: "text-neofest-abu-teks",
  },
  {
    id: "aset-02",
    label: "[ASET_02]",
    border: "border-2 border-dashed border-neofest-aksen",
    fill: "bg-neofest-utama",
    text: "text-neofest-aksen",
  },
];

export function AktivasiKomunitas() {
  return (
    <section className="bg-neofest-section py-12 px-6">
      <div
        className="bg-white border-2 border-dashed border-neofest-oranye rounded-[4px] p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center"
      >
        <div className="flex flex-col gap-8 w-full">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium text-neofest-oranye">
              [AKTIVASI KOMUNITAS KAMPUS]
            </span>
            <h3 className="font-mono text-xl font-medium leading-[28px] text-neofest-abu-teks">
              Ingin Menampilkan Karya atau Membuka Tenant?
            </h3>
            <p className="font-sans text-xs text-neofest-abu-teks leading-[16px]">
              Pendaftaran partisipasi untuk stan Program Studi, Lembaga
              Kemahasiswaan, Komunitas Kreatif, dan Tenant{" "}
              <br />
              Makanan/Minuman saat ini sedang dibuka untuk gelombang internal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/registrasi"
              className="flex items-center gap-1.5 bg-neofest-oranye px-4 py-2 rounded-[4px] shadow-sm font-mono text-xs font-medium text-neofest-utama hover:bg-neofest-oranye/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neofest-utama focus-visible:ring-offset-2"
            >
              Registrasi Delegasi
              <ArrowRight
                className="w-[12.67px] h-[10.67px] text-neofest-utama"
                aria-hidden="true"
              />
            </Link>
            <div className="flex flex-col bg-neofest-abu border border-neofest-abu-teks/40 rounded-[4px] px-[10px] py-1">
              <span className="font-mono text-[11px] font-medium text-neofest-abu-teks leading-[16.5px]">
                Batas Pengajuan:{" "}
                <span className="font-medium">[Menunggu Konfirmasi Panitia]</span>
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {ASETS.map((aset) => (
            <div
              key={aset.id}
              className={`flex w-24 h-24 flex-col items-center justify-center rounded-[4px] bg-neofest-abu ${aset.border}`}
            >
              <div
                className={`flex h-[16px] items-center justify-center rounded-[4px] px-1.5 py-0.5 ${aset.fill} border border-dashed border-neofest-abu-teks/40`}
              >
                <span
                  className={`font-mono text-[10px] font-medium leading-[15px] ${aset.text}`}
                >
                  {aset.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
