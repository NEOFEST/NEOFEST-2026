import type { Metadata } from "next";
import { Suspense } from "react";
import TombolCetak from "@/components/admin/TombolCetak";
import { FONT_JUDUL, KARTU, TEKS_REDUP } from "@/components/admin/gaya";
import { HARI_FESTIVAL, labelHari, labelHariKe, labelJam } from "@/lib/admin/festival";
import { svgQr, urlPresensi } from "@/lib/admin/qr";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Kode QR" };

export default function Halaman() {
  return (
    <Suspense fallback={<p className={`text-sm ${TEKS_REDUP}`}>Memuat kode QR…</p>}>
      <DaftarQr />
    </Suspense>
  );
}

// BELUM: membuat, menonaktifkan, dan mengganti token QR. Butuh database.
async function DaftarQr() {
  const sumber = await ambilSumber();
  const [gerbang, kode] = await Promise.all([sumber.daftarGerbang(), sumber.daftarKodeQr()]);
  const namaGerbang = new Map(gerbang.map((g) => [g.id, g.nama]));
  const kartu = await Promise.all(
    kode.map(async (k) => ({ ...k, url: urlPresensi(k.token), svg: await svgQr(urlPresensi(k.token)) })),
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-end print:hidden">
        <TombolCetak />
      </div>

      {kartu.length === 0 && <p className={`text-sm ${TEKS_REDUP}`}>Belum ada kode QR.</p>}

      {HARI_FESTIVAL.map((tanggal) => {
        const hari = kartu.filter((k) => k.tanggal === tanggal);
        if (hari.length === 0) return null;
        return (
          <section key={tanggal} aria-labelledby={`qr-${tanggal}`} className="space-y-3">
            <h2 id={`qr-${tanggal}`} className={`${FONT_JUDUL} text-xl text-[#084973] [text-shadow:0_2px_0_#fff3] sm:text-2xl print:hidden`}>
              {labelHariKe(tanggal)} · {labelHari(tanggal)}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:block">
              {hari.map((k) => (
                <li
                  key={k.id}
                  className={`${KARTU} flex flex-col items-center gap-3 p-5 text-center print:mb-0 print:h-screen print:break-after-page print:justify-center print:rounded-none print:border-0 print:shadow-none`}
                >
                  <div>
                    <p className="text-lg font-bold text-[#084973] print:text-3xl">{namaGerbang.get(k.gerbangId) ?? k.gerbangId}</p>
                    <p className={`text-sm ${TEKS_REDUP}`}>
                      {labelHari(k.tanggal)} · {labelJam(k.berlakuMulai)}–{labelJam(k.berlakuSampai)} WIB
                    </p>
                  </div>
                  <div
                    role="img"
                    aria-label={`Kode QR presensi ${namaGerbang.get(k.gerbangId) ?? ""}`}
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
          </section>
        );
      })}
    </div>
  );
}
