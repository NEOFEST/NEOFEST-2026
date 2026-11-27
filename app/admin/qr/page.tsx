import type { Metadata } from "next";
import { Suspense } from "react";
import Kerangka from "@/components/admin/Kerangka";
import TombolCetak from "@/components/admin/TombolCetak";
import { FONT_JUDUL, KARTU, TEKS_REDUP } from "@/components/admin/gaya";
import { HARI_FESTIVAL, labelHari, labelHariKe, labelJam } from "@/lib/admin/festival";
import type { ParamUrl } from "@/lib/admin/filter";
import { svgQr, urlPresensi } from "@/lib/admin/qr";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Kode QR" };

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<Kerangka jenis="qr" label="Memuat kode QR…" />}>
      <DaftarQr searchParams={searchParams} />
    </Suspense>
  );
}

// BELUM: membuat, menonaktifkan, dan mengganti token QR. Butuh database.
// Presensi hanya di satu titik scan, jadi cukup satu QR per hari festival.
async function DaftarQr({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const sumber = await ambilSumber((await searchParams).pratinjau);
  const kode = await sumber.daftarKodeQr();
  const kartu = await Promise.all(
    HARI_FESTIVAL.flatMap((tanggal) => kode.filter((k) => k.tanggal === tanggal)).map(async (k) => ({
      ...k,
      url: urlPresensi(k.token),
      svg: await svgQr(urlPresensi(k.token)),
    })),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className={`max-w-xl text-sm ${TEKS_REDUP}`}>
          Satu titik scan, satu QR per hari. Cetak QR sesuai harinya dan pasang di meja presensi;
          QR hari lain tidak berlaku.
        </p>
        <TombolCetak />
      </div>

      {kartu.length === 0 ? (
        <p className={`${KARTU} px-5 py-8 text-center text-sm ${TEKS_REDUP}`}>
          Belum ada kode QR. Kode QR tiap hari dibuat tim backend begitu database tersambung.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:block">
          {kartu.map((k) => (
            <li
              key={k.id}
              className={`${KARTU} flex flex-col items-center gap-3 p-5 text-center print:mb-0 print:h-screen print:break-after-page print:justify-center print:rounded-none print:border-0 print:shadow-none`}
            >
              <div>
                <h2 className={`${FONT_JUDUL} text-2xl text-[#084973] print:text-5xl`}>{labelHariKe(k.tanggal)}</h2>
                <p className={`text-sm ${TEKS_REDUP} print:text-2xl`}>
                  {labelHari(k.tanggal)} · {labelJam(k.berlakuMulai)}–{labelJam(k.berlakuSampai)} WIB
                </p>
              </div>
              <div
                role="img"
                aria-label={`Kode QR presensi ${labelHariKe(k.tanggal)}`}
                className="w-48 rounded-[10px] border-2 border-dashed border-[#fecb7c] p-2 print:w-[60vmin] print:border-0"
                // SVG dibuat oleh pustaka qrcode dari URL kita sendiri.
                dangerouslySetInnerHTML={{ __html: k.svg }}
              />
              <p className={`${FONT_JUDUL} text-base text-[#f3620f] print:text-3xl`}>Pindai untuk presensi NEOFEST 2026</p>
              <div className="flex w-full flex-col items-center gap-1.5 text-xs print:hidden">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-bold ring-1 ${k.aktif ? "bg-[#e9f7ee] text-[#0f7a3a] ring-[#0f7a3a]/30" : "bg-[#f3eee8] text-[#6b5544] ring-[#6b5544]/30"}`}
                >
                  {k.aktif ? "● Aktif" : "○ Nonaktif"}
                </span>
                <code className={`max-w-full font-[JetBrains_Mono,monospace] break-all ${TEKS_REDUP}`}>{k.url}</code>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
