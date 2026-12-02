import type { Metadata } from "next";
import { Suspense } from "react";
import FormTambahAdmin from "@/components/admin/FormTambahAdmin";
import Kerangka from "@/components/admin/Kerangka";
import { FONT_JUDUL, JUDUL_KARTU, KARTU, TEKS_REDUP } from "@/components/admin/gaya";
import type { ParamUrl } from "@/lib/admin/filter";
import { ambilSumber } from "@/lib/admin/sumber";

export const metadata: Metadata = { title: "Tambah Admin" };

export default function Halaman({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  return (
    <Suspense fallback={<Kerangka jenis="daftar" label="Memuat daftar admin…" />}>
      <KelolaAdmin searchParams={searchParams} />
    </Suspense>
  );
}

async function KelolaAdmin({ searchParams }: { searchParams: Promise<ParamUrl> }) {
  const { pratinjau } = await searchParams;
  const sumber = await ambilSumber(pratinjau, "/admin/kelola-admin");
  const daftar = (await sumber.daftarAdmin?.()) ?? [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className={`${FONT_JUDUL} text-xl text-[#084973] [text-shadow:0_2px_0_#fff3] sm:text-2xl`}>
          Kelola Admin
        </h2>
        <p className={`max-w-2xl text-sm ${TEKS_REDUP}`}>
          Tambahkan akun email panitia yang diizinkan mengakses dashboard ringkasan, daftar pengunjung, dan halaman
          Scan QR.
        </p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.25fr]">
        <FormTambahAdmin contoh={sumber.jenis === "contoh"} />

        <section aria-labelledby="judul-daftar-admin" className={`${KARTU} p-4 sm:p-5`}>
          <div className="flex items-center justify-between gap-2">
            <h3 id="judul-daftar-admin" className={JUDUL_KARTU}>
              Daftar admin terdaftar
            </h3>
            <span className="rounded-full bg-[#e6f0f7] px-2.5 py-0.5 text-xs font-bold text-[#084973]">
              {daftar.length} akun
            </span>
          </div>

          {daftar.length === 0 ? (
            <p className={`mt-4 rounded-[12px] border-2 border-dashed border-[#fecb7c] bg-[#fffaf0] px-4 py-6 text-center text-sm ${TEKS_REDUP}`}>
              Belum ada akun admin terdaftar.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#f6e6cc]">
              {daftar.map((admin) => (
                <li key={admin.email} className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    {admin.nama && <p className="truncate font-bold text-[#1c1917]">{admin.nama}</p>}
                    <p className={`truncate text-sm ${admin.nama ? TEKS_REDUP : "font-bold text-[#1c1917]"}`}>
                      {admin.email}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${
                      admin.sumber === "bawaan"
                        ? "bg-[#e6f0f7] text-[#084973] ring-[#084973]/25"
                        : "bg-[#fff0e6] text-[#ba4808] ring-[#f3620f]/35"
                    }`}
                  >
                    {admin.sumber === "bawaan" ? "Bawaan" : "Tambahan"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
