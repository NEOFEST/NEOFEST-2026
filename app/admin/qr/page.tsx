import type { Metadata } from "next";
import { Suspense } from "react";
import TombolCetak from "@/components/admin/TombolCetak";
import { HARI_FESTIVAL, labelHari, labelJam } from "@/lib/admin/festival";
import { svgQr, urlPresensi } from "@/lib/admin/qr";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Kode QR" };

export default function Halaman() {
  return (
    <Suspense fallback={<p className="text-sm text-stone-500">Memuat kode QR…</p>}>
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
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="max-w-prose text-sm text-stone-600">
          Satu QR per gerbang per hari. Isinya tautan presensi berisi token rahasia: jangan
          dibagikan di grup atau media sosial, cukup dipasang di gerbang.
        </p>
        <TombolCetak />
      </div>

      {kartu.length === 0 && <p className="text-sm text-stone-500">Belum ada kode QR.</p>}

      {HARI_FESTIVAL.map((tanggal) => {
        const hari = kartu.filter((k) => k.tanggal === tanggal);
        if (hari.length === 0) return null;
        return (
          <section key={tanggal} aria-labelledby={`qr-${tanggal}`} className="space-y-3">
            <h2 id={`qr-${tanggal}`} className="text-lg font-semibold print:hidden">{labelHari(tanggal)}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:block">
              {hari.map((k) => (
                <li
                  key={k.id}
                  className="flex flex-col items-center gap-3 rounded-lg border border-garis bg-white p-4 text-center print:mb-0 print:h-screen print:break-after-page print:justify-center print:border-0"
                >
                  <div>
                    <p className="font-semibold">{namaGerbang.get(k.gerbangId) ?? k.gerbangId}</p>
                    <p className="text-sm text-stone-600">
                      {labelHari(k.tanggal)} · {labelJam(k.berlakuMulai)}–{labelJam(k.berlakuSampai)} WIB
                    </p>
                  </div>
                  <div
                    role="img"
                    aria-label={`Kode QR presensi ${namaGerbang.get(k.gerbangId) ?? ""}`}
                    className="w-48 print:w-[60vmin]"
                    // SVG dibuat oleh pustaka qrcode dari URL kita sendiri.
                    dangerouslySetInnerHTML={{ __html: k.svg }}
                  />
                  <p className="text-sm font-medium print:text-xl">Pindai untuk presensi NEOFEST 2026</p>
                  <div className="flex items-center gap-2 text-xs print:hidden">
                    <span
                      className={`rounded-full px-2 py-0.5 ${k.aktif ? "bg-emerald-50 text-emerald-800" : "bg-stone-100 text-stone-600"}`}
                    >
                      {k.aktif ? "● Aktif" : "○ Nonaktif"}
                    </span>
                    <code className="break-all text-stone-500">{k.url}</code>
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
