import { LABEL_KATEGORI, URUTAN_KATEGORI as URUTAN } from "@/lib/admin/csv";
import { rentangJam, skalaRapi } from "@/lib/admin/ringkasan";
import type { Kategori } from "@/lib/presensi/kategori";
import { formatAngka } from "./KartuAngka";
import { TEKS_REDUP, WARNA_KATEGORI } from "./gaya";

const dua = (n: number) => String(n).padStart(2, "0");

/**
 * Kolom presensi per jam, bertumpuk per kategori (mahasiswa paling bawah, umum paling atas).
 * Hover/fokus kolom untuk angka persisnya.
 */
export default function GrafikPerJam({ perJam }: { perJam: Record<Kategori, number[]> }) {
  const total = perJam.mahasiswa.map((n, j) => n + perJam.dosen[j] + perJam.umum[j]);
  const [awal, akhir] = rentangJam(total);
  const jam = Array.from({ length: akhir - awal + 1 }, (_, i) => awal + i);
  const { atas, garis } = skalaRapi(Math.max(...jam.map((j) => total[j])));

  return (
    <div>
      <ul className="mb-5 flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Keterangan warna">
        {URUTAN.map((k) => (
          <li key={k} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3 rounded-[3px] ${WARNA_KATEGORI[k].batang}`} />
            {LABEL_KATEGORI[k]}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        {/* Sumbu Y */}
        <div aria-hidden="true" className={`relative h-48 w-8 shrink-0 text-right text-[11px] tabular-nums sm:h-56 ${TEKS_REDUP}`}>
          {garis.map((v) => (
            <span key={v} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(v / atas) * 100}%` }}>
              {formatAngka(v)}
            </span>
          ))}
        </div>

        <div className="relative min-w-0 flex-1">
          {/* Garis bantu */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 sm:h-56">
            {garis.map((v) => (
              <div key={v} className="absolute inset-x-0 border-t border-dashed border-[#f0dcc0]" style={{ bottom: `${(v / atas) * 100}%` }} />
            ))}
          </div>

          <ul className="relative flex h-48 items-end gap-px sm:h-56 sm:gap-0.5" aria-label="Presensi per jam">
            {jam.map((j, i) => {
              const n = total[j];
              return (
                <li
                  key={j}
                  tabIndex={0}
                  aria-label={`${dua(j)}.00–${dua(j + 1)}.00: ${n} presensi (${perJam.mahasiswa[j]} mahasiswa, ${perJam.dosen[j]} dosen/tendik, ${perJam.umum[j]} umum)`}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end outline-none"
                >
                  <div
                    className="adm-tumbuh-y flex w-full max-w-7 flex-col-reverse overflow-hidden rounded-t-[5px] transition-[filter] group-hover:brightness-110 group-focus-visible:brightness-110"
                    style={{ height: `${(n / atas) * 100}%`, "--i": i } as React.CSSProperties}
                  >
                    {URUTAN.map((k) => (
                      <div
                        key={k}
                        className={WARNA_KATEGORI[k].batang}
                        style={{ height: n ? `${(perJam[k][j] / n) * 100}%` : 0 }}
                      />
                    ))}
                  </div>
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 rounded-[8px] bg-[#084973] px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-[0_3px_0_#04304d] group-hover:block group-focus-visible:block"
                  >
                    <b>
                      {dua(j)}.00–{dua(j + 1)}.00 · {formatAngka(n)}
                    </b>
                    <br />
                    {formatAngka(perJam.mahasiswa[j])} mhs · {formatAngka(perJam.dosen[j])} dosen · {formatAngka(perJam.umum[j])} umum
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Sumbu X */}
          <div aria-hidden="true" className={`mt-1 flex text-[11px] tabular-nums ${TEKS_REDUP}`}>
            {jam.map((j) => (
              <span key={j} className="flex-1 text-center">
                {(j - awal) % 2 === 0 ? dua(j) : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-bold text-[#084973]">Lihat sebagai tabel</summary>
        <table className="mt-2 w-full max-w-sm text-left">
          <thead className={TEKS_REDUP}>
            <tr>
              <th className="py-1 font-normal">Jam (WIB)</th>
              <th className="py-1 text-right font-normal">Mahasiswa</th>
              <th className="py-1 text-right font-normal">Dosen</th>
              <th className="py-1 text-right font-normal">Umum</th>
              <th className="py-1 text-right font-normal">Total</th>
            </tr>
          </thead>
          <tbody>
            {jam.map((j) => (
              <tr key={j} className="border-t border-[#f0dcc0]">
                <td className="py-1">
                  {dua(j)}.00–{dua(j + 1)}.00
                </td>
                <td className="py-1 text-right tabular-nums">{formatAngka(perJam.mahasiswa[j])}</td>
                <td className="py-1 text-right tabular-nums">{formatAngka(perJam.dosen[j])}</td>
                <td className="py-1 text-right tabular-nums">{formatAngka(perJam.umum[j])}</td>
                <td className="py-1 text-right font-bold tabular-nums">{formatAngka(total[j])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
