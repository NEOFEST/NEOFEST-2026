import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatAngka } from "@/components/admin/KartuAngka";
import { HARI_FESTIVAL, labelHari, labelJam } from "@/lib/admin/festival";
import { filterDariParam, filterKeParam, halamanDariParam, type ParamUrl } from "@/lib/admin/filter";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Pengunjung" };

const PER_HALAMAN = 50;

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<p className="text-sm text-stone-500">Memuat daftar pengunjung…</p>}>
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

  return (
    <div className="space-y-4">
      <form method="get" className="flex flex-wrap items-end gap-3 rounded-lg border border-garis bg-white p-4 text-sm">
        <label className="flex flex-col gap-1">
          <span className="text-stone-600">Tanggal</span>
          <select name="tanggal" defaultValue={filter.tanggal ?? ""} className="rounded-md border border-garis bg-white px-2 py-1.5">
            <option value="">Semua hari</option>
            {HARI_FESTIVAL.map((t) => (
              <option key={t} value={t}>{labelHari(t)}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-stone-600">Gerbang</span>
          <select name="gerbang" defaultValue={filter.gerbangId ?? ""} className="rounded-md border border-garis bg-white px-2 py-1.5">
            <option value="">Semua gerbang</option>
            {gerbang.map((g) => (
              <option key={g.id} value={g.id}>{g.nama}</option>
            ))}
          </select>
        </label>
        <label className="flex min-w-48 flex-1 flex-col gap-1">
          <span className="text-stone-600">Cari nama atau email</span>
          <input type="search" name="cari" defaultValue={filter.cari ?? ""} maxLength={100} className="rounded-md border border-garis px-2 py-1.5" />
        </label>
        <button type="submit" className="rounded-md bg-[#084973] px-4 py-1.5 font-medium text-white hover:bg-[#063b5d]">
          Terapkan
        </button>
        {adaFilter && (
          <Link href="/admin/pengunjung" className="py-1.5 text-stone-600 hover:text-[#084973]">Reset</Link>
        )}
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone-600">
          <b className="tabular-nums text-teks">{formatAngka(presensi.length)}</b> presensi
          {adaFilter ? " sesuai filter" : ""}
        </p>
        {/* <a>, bukan <Link>: ini unduhan berkas, bukan navigasi halaman. */}
        <a
          href={`/admin/pengunjung/unduh${q.size ? `?${q}` : ""}`}
          className="rounded-md border border-garis bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-[#084973] hover:text-[#084973]"
        >
          Unduh CSV
        </a>
      </div>

      <div className="overflow-x-auto rounded-lg border border-garis bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-garis text-stone-500">
            <tr>
              <th scope="col" className="px-4 py-2 font-normal">Waktu (WIB)</th>
              <th scope="col" className="px-4 py-2 font-normal">Nama</th>
              <th scope="col" className="px-4 py-2 font-normal">Email</th>
              <th scope="col" className="px-4 py-2 font-normal">Gerbang</th>
            </tr>
          </thead>
          <tbody>
            {baris.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-stone-500">
                  Tidak ada presensi{adaFilter ? " yang cocok dengan filter" : ""}.
                </td>
              </tr>
            ) : (
              baris.map((p) => (
                <tr key={p.id} className="border-t border-stone-100">
                  <td className="whitespace-nowrap px-4 py-2 tabular-nums text-stone-600">
                    {labelHari(p.tanggal)}, {labelJam(p.waktu)}
                  </td>
                  <td className="px-4 py-2">{p.nama}</td>
                  <td className="px-4 py-2 text-stone-600">{p.email}</td>
                  <td className="whitespace-nowrap px-4 py-2">{namaGerbang.get(p.gerbangId) ?? p.gerbangId}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {jumlahHalaman > 1 && (
        <nav aria-label="Halaman" className="flex items-center justify-between text-sm">
          {halaman > 1 ? (
            <Link href={keHalaman(halaman - 1)} className="text-[#084973] hover:underline">← Sebelumnya</Link>
          ) : <span />}
          <span className="tabular-nums text-stone-600">Halaman {halaman} dari {jumlahHalaman}</span>
          {halaman < jumlahHalaman ? (
            <Link href={keHalaman(halaman + 1)} className="text-[#084973] hover:underline">Berikutnya →</Link>
          ) : <span />}
        </nav>
      )}
    </div>
  );
}
