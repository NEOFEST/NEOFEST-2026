import Link from "next/link";
import { Suspense } from "react";
import BarGerbang from "@/components/admin/BarGerbang";
import GrafikPerJam from "@/components/admin/GrafikPerJam";
import KartuAngka from "@/components/admin/KartuAngka";
import KartuKategori from "@/components/admin/KartuKategori";
import KartuKeterlibatan from "@/components/admin/KartuKeterlibatan";
import LencanaKategori from "@/components/admin/LencanaKategori";
import Perbarui from "@/components/admin/Perbarui";
import { FONT_JUDUL, JUDUL_KARTU, KARTU, TEKS_REDUP } from "@/components/admin/gaya";
import {
  adalahHariFestival,
  HARI_FESTIVAL,
  labelHari,
  labelHariKe,
  labelJam,
  tanggalWib,
  TARGET_KETERLIBATAN,
  TARGET_MAHASISWA,
} from "@/lib/admin/festival";
import type { ParamUrl } from "@/lib/admin/filter";
import { hitungPerJamKategori, hitungRingkasan, kategoriPresensi } from "@/lib/admin/ringkasan";
import { ambilSumber } from "@/lib/admin/sumber";
import type { Tanggal } from "@/lib/admin/tipe";

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<p className={`text-sm ${TEKS_REDUP}`}>Memuat ringkasan…</p>}>
      <Ringkasan searchParams={searchParams} />
    </Suspense>
  );
}

async function Ringkasan({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const sumber = await ambilSumber();
  const [param, gerbang, presensi, keterlibatan] = await Promise.all([
    searchParams,
    sumber.daftarGerbang(),
    sumber.daftarPresensi(),
    sumber.daftarKeterlibatan(),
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
  const ringkasHari = semua.perHari.find((h) => h.tanggal === hari);
  const perGerbangHari = hitungRingkasan(presensiHari, gerbang).perGerbang;
  const namaGerbang = new Map(gerbang.map((g) => [g.id, g.nama]));

  return (
    <div className="space-y-8">
      <section aria-labelledby="judul-kpi" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="judul-kpi" className={`${FONT_JUDUL} text-xl text-[#084973] [text-shadow:0_2px_0_#fff3] sm:text-2xl`}>
            Kehadiran
          </h2>
          <Perbarui />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <KartuKategori kategori="mahasiswa" nilai={semua.perKategori.mahasiswa} target={TARGET_MAHASISWA} />
          </div>
          <KartuKategori kategori="dosen" nilai={semua.perKategori.dosen} />
          <KartuKategori kategori="umum" nilai={semua.perKategori.umum} />
        </div>
        <div className="grid gap-3 lg:grid-cols-5">
          <div className="grid grid-cols-2 gap-3 lg:col-span-2">
            <KartuAngka label="Total presensi" nilai={semua.total} keterangan="Semua hari" />
            <KartuAngka label="Jumlah orang" nilai={semua.pengunjungUnik} keterangan="Datang berkali-kali tetap dihitung 1" />
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-3">
            {semua.perHari.map((h) => (
              <KartuAngka
                key={h.tanggal}
                ringkas
                label={
                  <>
                    <b className="text-[#084973]">{labelHariKe(h.tanggal)}</b>
                    <span className="block sm:inline">
                      <span className="hidden sm:inline"> · </span>
                      {labelHari(h.tanggal)}
                    </span>
                  </>
                }
                nilai={h.jumlah}
                sorot={h.tanggal === hariIni}
                keterangan={
                  h.tanggal === hariIni ? (
                    "Hari ini"
                  ) : (
                    <>
                      <span className="block">{h.mahasiswa} mhs</span>
                      <span className="block sm:inline">{h.dosen} dosen</span>
                      <span className="hidden sm:inline"> · </span>
                      <span className="block sm:inline">{h.umum} umum</span>
                    </>
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-ekosistem" className="space-y-3">
        <div>
          <h2 id="judul-ekosistem" className={`${FONT_JUDUL} text-xl text-[#084973] [text-shadow:0_2px_0_#fff3] sm:text-2xl`}>
            Ekosistem Kampus
          </h2>
          <p className={`text-sm ${TEKS_REDUP}`}>
            Keterlibatan Prodi, UKM, dan Komunitas di pameran · target {TARGET_KETERLIBATAN}% masing-masing
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {keterlibatan.map((k) => (
            <KartuKeterlibatan key={k.jenis} data={k} target={TARGET_KETERLIBATAN} />
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-hari" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="judul-hari" className={`${FONT_JUDUL} text-xl text-[#084973] [text-shadow:0_2px_0_#fff3] sm:text-2xl`}>
            {labelHariKe(hari)} · {labelHari(hari)}
          </h2>
          <nav aria-label="Pilih hari" className="flex w-full rounded-[12px] border-2 border-[#fecb7c] bg-[#fff6e3] p-1 text-sm sm:w-auto">
            {HARI_FESTIVAL.map((t) => (
              <Link
                key={t}
                href={`/admin?hari=${t}`}
                scroll={false}
                aria-current={t === hari ? "true" : undefined}
                className="flex-1 rounded-[8px] px-3 py-1.5 text-center font-bold whitespace-nowrap text-[#084973] hover:bg-[#fecb7c]/50 aria-[current=true]:bg-[#084973] aria-[current=true]:text-white sm:flex-none"
              >
                {labelHariKe(t)}
                <span className="hidden sm:inline"> · {labelHari(t)}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <figure className={`${KARTU} min-w-0 p-4 sm:p-5`}>
            <figcaption className="mb-3">
              <p className={JUDUL_KARTU}>Presensi per jam</p>
              <p className={`text-sm ${TEKS_REDUP}`}>
                {presensiHari.length} presensi · {ringkasHari?.mahasiswa ?? 0} mahasiswa ·{" "}
                {ringkasHari?.dosen ?? 0} dosen/tendik · {ringkasHari?.umum ?? 0} umum
              </p>
            </figcaption>
            <GrafikPerJam perJam={hitungPerJamKategori(presensi, hari)} />
          </figure>

          <div className="space-y-4">
            <figure className={`${KARTU} p-4 sm:p-5`}>
              <figcaption className={`mb-4 ${JUDUL_KARTU}`}>Per gerbang</figcaption>
              <BarGerbang data={perGerbangHari} />
            </figure>

            <section aria-labelledby="judul-terbaru" className={`${KARTU} p-4 sm:p-5`}>
              <h3 id="judul-terbaru" className={`mb-3 ${JUDUL_KARTU}`}>
                Presensi terakhir
              </h3>
              {presensiHari.length === 0 ? (
                <p className={`text-sm ${TEKS_REDUP}`}>Belum ada presensi di hari ini.</p>
              ) : (
                <ul className="divide-y divide-[#f6e6cc] text-sm">
                  {presensiHari.slice(0, 5).map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2 first:pt-0">
                      <span className="min-w-0">
                        <span className="block truncate font-bold">{p.nama}</span>
                        <span className={`block text-xs tabular-nums ${TEKS_REDUP}`}>
                          {labelJam(p.waktu)} · {namaGerbang.get(p.gerbangId) ?? p.gerbangId}
                        </span>
                      </span>
                      <LencanaKategori kategori={kategoriPresensi(p)} />
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={`/admin/pengunjung?tanggal=${hari}`}
                className="mt-3 inline-block text-sm font-bold text-[#f3620f] underline-offset-2 hover:underline"
              >
                Lihat semua pengunjung {labelHariKe(hari)} →
              </Link>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
