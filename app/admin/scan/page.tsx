import type { Metadata } from "next";
import { Suspense } from "react";
import Kerangka from "@/components/admin/Kerangka";
import PemindaiQr from "@/components/admin/PemindaiQr";
import { TEKS_REDUP } from "@/components/admin/gaya";
import { adalahHariFestival, labelHari, labelHariKe, tanggalWib } from "@/lib/admin/festival";
import type { ParamUrl } from "@/lib/admin/filter";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Scan QR" };

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<Kerangka jenis="qr" label="Menyiapkan pemindai…" />}>
      <Scan searchParams={searchParams} />
    </Suspense>
  );
}

// Satu titik presensi: panitia memindai QR tiket harian di HP peserta.
async function Scan({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const { pratinjau } = await searchParams;
  const sumber = await ambilSumber(pratinjau, "/admin/scan");
  // ?pratinjau=hasil (hanya npm run dev): tampilkan contoh keempat jenis hasil scan.
  const pratinjauHasil = process.env.NODE_ENV === "development" && pratinjau === "hasil";
  const hariIni = tanggalWib(new Date());
  return (
    <div className="space-y-4">
      <p className={`max-w-2xl text-sm ${TEKS_REDUP}`}>
        {adalahHariFestival(hariIni) ? (
          <>
            Hari ini <b className="text-[#084973]">{labelHariKe(hariIni)} · {labelHari(hariIni)}</b>.{" "}
          </>
        ) : (
          <>Hari ini bukan hari festival, jadi tiket asli akan ditolak. </>
        )}
        Minta peserta membuka tiketnya di <b>/presensi</b>, lalu pindai QR-nya. Setiap peserta hanya tercatat sekali
        per hari.
      </p>
      <PemindaiQr contoh={sumber.jenis === "contoh"} pratinjauHasil={pratinjauHasil} />
    </div>
  );
}
