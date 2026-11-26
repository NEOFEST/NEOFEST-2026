import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatAngka } from "@/components/admin/KartuAngka";
import LencanaKategori from "@/components/admin/LencanaKategori";
import {
  KARTU,
  KOLOM_ISIAN,
  LABEL_ISIAN,
  TEKS_REDUP,
  TOMBOL_GARIS,
  TOMBOL_KUNING,
  TOMBOL_UTAMA,
} from "@/components/admin/gaya";
import { HARI_FESTIVAL, labelHari, labelHariKe, labelJam } from "@/lib/admin/festival";
import { filterDariParam, filterKeParam, halamanDariParam, type ParamUrl } from "@/lib/admin/filter";
import { kategoriPresensi } from "@/lib/admin/ringkasan";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Pengunjung" };

const PER_HALAMAN = 50;

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<p className={`text-sm ${TEKS_REDUP}`}>Memuat daftar pengunjung…</p>}>
      <DaftarPengunjung searchParams={searchParams} />
    </Suspense>
  );
}

async function DaftarPengunjung({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const sumber = await ambilSumber();
  const param = await searchParams;
  const filter = filterDariParam(param);
  const [gerbang, presensi] = await Promise.all([
    sumber.daftarGerbang(),
    sumber.daftarPresensi(filter),
  ]);
  const namaGerbang = new Map(gerbang.map((g) => [g.id, g.nama]));

  const jumlahHalaman = Math.max(1, Math.ceil(presensi.length / PER_HALAMAN));
  const halaman = Math.min(halamanDariParam(param), jumlahHalaman);
  const baris = presensi.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN);

  const q = filterKeParam(filter);
  const keHalaman = (n: number) => {
    const p = new URLSearchParams(q);
    if (n > 1) p.set("halaman", String(n));
    return `/admin/pengunjung${p.size ? `?${p}` : ""}`;
  };
  const adaFilter = q.size > 0;
  const waktu = (p: (typeof baris)[number]) => `${labelHariKe(p.tanggal)} · ${labelHari(p.tanggal)}, ${labelJam(p.waktu)}`;

  return (
    <div className="space-y-4">
      <form method="get" className={`${KARTU} grid gap-3 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.6fr)_auto]`}>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_ISIAN}>Hari</span>
          <select name="tanggal" defaultValue={filter.tanggal ?? ""} className={KOLOM_ISIAN}>
            <option value="">Semua hari</option>
            {HARI_FESTIVAL.map((t) => (
              <option key={t} value={t}>
                {labelHariKe(t)} · {labelHari(t)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_ISIAN}>Kategori</span>
          <select name="kategori" defaultValue={filter.kategori ?? ""} className={KOLOM_ISIAN}>
            <option value="">Semua kategori</option>
            <option value="mahasiswa">Mahasiswa ITERA</option>
            <option value="dosen">Dosen/Tendik ITERA</option>
            <option value="umum">Umum</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_ISIAN}>Gerbang</span>
          <select name="gerbang" defaultValue={filter.gerbangId ?? ""} className={KOLOM_ISIAN}>
            <option value="">Semua gerbang</option>
            {gerbang.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nama}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_ISIAN}>Cari nama atau email</span>
          <input
            type="search"
            name="cari"
            defaultValue={filter.cari ?? ""}
            maxLength={100}
            placeholder="mis. rey atau @gmail.com"
            className={KOLOM_ISIAN}
          />
        </label>
        <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-1">
          <button type="submit" className={`${TOMBOL_UTAMA} flex-1 lg:flex-none`}>
            Terapkan
          </button>
          {adaFilter && (
            <Link href="/admin/pengunjung" className={`${TOMBOL_GARIS} flex-1 lg:flex-none`}>
              Reset
            </Link>
          )}
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={`text-sm ${TEKS_REDUP}`}>
          <b className="text-lg tabular-nums text-[#084973]">{formatAngka(presensi.length)}</b> presensi
          {adaFilter ? " sesuai filter" : ""}
        </p>
        <div className="flex w-full flex-col gap-1 sm:w-auto sm:items-end">
          {/* <a>, bukan <Link>: ini unduhan berkas, bukan navigasi halaman. */}
          <a href={`/admin/pengunjung/unduh${q.size ? `?${q}` : ""}`} className={`${TOMBOL_KUNING} w-full sm:w-auto`}>
            <span aria-hidden="true">⬇</span> Unduh CSV
          </a>
          <span className={`text-xs ${TEKS_REDUP}`}>Untuk Google Sheets: File → Impor → unggah CSV ini</span>
        </div>
      </div>

      {baris.length === 0 ? (
        <p className={`${KARTU} px-4 py-10 text-center ${TEKS_REDUP}`}>
          Tidak ada presensi{adaFilter ? " yang cocok dengan filter" : ""}.
        </p>
      ) : (
        <>
          {/* HP: kartu bertumpuk supaya tidak perlu geser ke samping. */}
          <ul className="space-y-2 md:hidden">
            {baris.map((p) => (
              <li key={p.id} className={`${KARTU} p-3.5`}>
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 font-bold break-words">{p.nama}</p>
                  <LencanaKategori kategori={kategoriPresensi(p)} />
                </div>
                <p className={`mt-0.5 text-sm break-all ${TEKS_REDUP}`}>{p.email}</p>
                <p className="mt-2 text-xs tabular-nums text-[#084973]">
                  {waktu(p)} · {namaGerbang.get(p.gerbangId) ?? p.gerbangId}
                </p>
              </li>
            ))}
          </ul>

          {/* Desktop: tabel. */}
          <div className={`${KARTU} hidden overflow-x-auto md:block`}>
            <table className="w-full text-left text-sm">
              <thead className="bg-[#fff1cc] text-xs tracking-wider text-[#084973] uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">Waktu masuk (WIB)</th>
                  <th scope="col" className="px-4 py-3">Nama</th>
                  <th scope="col" className="px-4 py-3">Email</th>
                  <th scope="col" className="px-4 py-3">Kategori</th>
                  <th scope="col" className="px-4 py-3">Gerbang</th>
                </tr>
              </thead>
              <tbody>
                {baris.map((p) => (
                  <tr key={p.id} className="border-t border-[#f6e6cc] even:bg-[#fffaf0] hover:bg-[#fff4e0]">
                    <td className={`px-4 py-2.5 whitespace-nowrap tabular-nums ${TEKS_REDUP}`}>{waktu(p)}</td>
                    <td className="px-4 py-2.5 font-bold">{p.nama}</td>
                    <td className={`px-4 py-2.5 ${TEKS_REDUP}`}>{p.email}</td>
                    <td className="px-4 py-2.5">
                      <LencanaKategori kategori={kategoriPresensi(p)} />
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{namaGerbang.get(p.gerbangId) ?? p.gerbangId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {jumlahHalaman > 1 && (
        <nav aria-label="Halaman" className="flex items-center justify-between gap-2 text-sm">
          {halaman > 1 ? (
            <Link href={keHalaman(halaman - 1)} className={TOMBOL_GARIS}>
              ← <span className="hidden sm:inline">Sebelumnya</span>
            </Link>
          ) : (
            <span />
          )}
          <span className={`tabular-nums ${TEKS_REDUP}`}>
            Halaman <b className="text-[#084973]">{halaman}</b> dari {jumlahHalaman}
          </span>
          {halaman < jumlahHalaman ? (
            <Link href={keHalaman(halaman + 1)} className={TOMBOL_GARIS}>
              <span className="hidden sm:inline">Berikutnya</span> →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
