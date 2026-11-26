import Link from "next/link";
import { Suspense } from "react";
import BarGerbang from "@/components/admin/BarGerbang";
import GrafikPerJam from "@/components/admin/GrafikPerJam";
import KartuAngka from "@/components/admin/KartuAngka";
import Perbarui from "@/components/admin/Perbarui";
import { adalahHariFestival, HARI_FESTIVAL, labelHari, labelJam, tanggalWib } from "@/lib/admin/festival";
import type { ParamUrl } from "@/lib/admin/filter";
import { hitungPerJam, hitungRingkasan } from "@/lib/admin/ringkasan";
import { ambilSumber } from "@/lib/admin/sumber";
import type { Tanggal } from "@/lib/admin/tipe";

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<p className="text-sm text-stone-500">Memuat ringkasan…</p>}>
      <Ringkasan searchParams={searchParams} />
    </Suspense>
  );
}

async function Ringkasan({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const sumber = await ambilSumber();
  const [param, gerbang, presensi] = await Promise.all([
    searchParams,
    sumber.daftarGerbang(),
    sumber.daftarPresensi(),
  ]);
  const semua = hitungRingkasan(presensi, gerbang);

  // Hari yang dilihat: dari URL; kalau tidak ada, hari ini (saat festival),
  // lalu hari terakhir yang sudah ada datanya, lalu hari pertama.
  const dariUrl = Array.isArray(param.hari) ? param.hari[0] : param.hari;
  const hariIni = tanggalWib(new Date());
  const hari: Tanggal = adalahHariFestival(dariUrl)
    ? dariUrl
    : adalahHariFestival(hariIni)
      ? hariIni
      : (semua.perHari.findLast((h) => h.jumlah > 0)?.tanggal ?? HARI_FESTIVAL[0]);

  const presensiHari = presensi.filter((p) => p.tanggal === hari);
  const perGerbangHari = hitungRingkasan(presensiHari, gerbang).perGerbang;
  const namaGerbang = new Map(gerbang.map((g) => [g.id, g.nama]));

  return (
    <div className="space-y-8">
      <section aria-labelledby="judul-total" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 id="judul-total" className="text-lg font-semibold">Semua hari</h2>
          <Perbarui />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <KartuAngka label="Total presensi" nilai={semua.total} />
          <KartuAngka label="Pengunjung unik" nilai={semua.pengunjungUnik} keterangan="Dihitung per email" />
          {semua.perHari.map((h) => (
            <KartuAngka key={h.tanggal} label={labelHari(h.tanggal)} nilai={h.jumlah} keterangan={h.tanggal === hariIni ? "Hari ini" : undefined} />
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-hari" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="judul-hari" className="text-lg font-semibold">
            Per hari · {labelHari(hari)}
          </h2>
          <nav aria-label="Pilih hari" className="flex rounded-md border border-garis bg-white p-0.5 text-sm">
            {HARI_FESTIVAL.map((t) => (
              <Link
                key={t}
                href={`/admin?hari=${t}`}
                scroll={false}
                aria-current={t === hari ? "true" : undefined}
                className="rounded px-3 py-1 text-stone-600 hover:text-[#084973] aria-[current=true]:bg-[#084973] aria-[current=true]:text-white"
              >
                {labelHari(t)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <figure className="rounded-lg border border-garis bg-white p-4">
            <figcaption className="mb-4">
              <p className="font-medium">Presensi per jam</p>
              <p className="text-sm text-stone-500">
                {presensiHari.length} presensi · jam WIB
              </p>
            </figcaption>
            <GrafikPerJam perJam={hitungPerJam(presensi, hari)} />
          </figure>

          <div className="space-y-4">
            <figure className="rounded-lg border border-garis bg-white p-4">
              <figcaption className="mb-4 font-medium">Per gerbang</figcaption>
              <BarGerbang data={perGerbangHari} />
            </figure>

            <section aria-labelledby="judul-terbaru" className="rounded-lg border border-garis bg-white p-4">
              <h3 id="judul-terbaru" className="mb-3 font-medium">Presensi terakhir</h3>
              {presensiHari.length === 0 ? (
                <p className="text-sm text-stone-500">Belum ada presensi di hari ini.</p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {presensiHari.slice(0, 5).map((p) => (
                    <li key={p.id} className="flex justify-between gap-3">
                      <span className="truncate">{p.nama}</span>
                      <span className="shrink-0 tabular-nums text-stone-500">
                        {labelJam(p.waktu)} · {namaGerbang.get(p.gerbangId) ?? p.gerbangId}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Link href={`/admin/pengunjung?tanggal=${hari}`} className="mt-3 inline-block text-sm text-[#084973] underline-offset-2 hover:underline">
                Lihat semua pengunjung hari ini →
              </Link>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
