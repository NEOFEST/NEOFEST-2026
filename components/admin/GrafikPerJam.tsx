import { rentangJam, skalaRapi } from "@/lib/admin/ringkasan";
import { formatAngka } from "./KartuAngka";

const dua = (n: number) => String(n).padStart(2, "0");

/** Kolom presensi per jam (satu seri). Hover/fokus kolom untuk angka persisnya. */
export default function GrafikPerJam({ perJam }: { perJam: number[] }) {
  const [awal, akhir] = rentangJam(perJam);
  const jam = Array.from({ length: akhir - awal + 1 }, (_, i) => awal + i);
  const { atas, garis } = skalaRapi(Math.max(...jam.map((j) => perJam[j])));

  return (
    <div>
      <div className="flex gap-2">
        {/* Sumbu Y */}
        <div aria-hidden="true" className="relative h-48 w-8 shrink-0 text-right text-[11px] tabular-nums text-stone-500">
          {garis.map((v) => (
            <span key={v} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(v / atas) * 100}%` }}>
              {formatAngka(v)}
            </span>
          ))}
        </div>

        <div className="relative flex-1">
          {/* Garis bantu */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48">
            {garis.map((v) => (
              <div key={v} className="absolute inset-x-0 border-t border-stone-200" style={{ bottom: `${(v / atas) * 100}%` }} />
            ))}
          </div>

          <ul className="relative flex h-48 items-end" aria-label="Presensi per jam">
            {jam.map((j) => {
              const n = perJam[j];
              return (
                <li
                  key={j}
                  tabIndex={0}
                  aria-label={`${dua(j)}.00–${dua(j + 1)}.00: ${n} presensi`}
                  className="group relative flex h-full flex-1 items-end justify-center outline-none"
                >
                  <div
                    className="w-full max-w-6 rounded-t-[4px] bg-[#084973] group-hover:bg-[#0b6aa6] group-focus-visible:bg-[#0b6aa6]"
                    style={{ height: `${(n / atas) * 100}%` }}
                  />
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-stone-900 px-2 py-1 text-xs text-white shadow group-hover:block group-focus-visible:block"
                  >
                    {dua(j)}.00–{dua(j + 1)}.00 · <b className="tabular-nums">{formatAngka(n)}</b>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Sumbu X */}
          <div aria-hidden="true" className="mt-1 flex text-[11px] tabular-nums text-stone-500">
            {jam.map((j) => (
              <span key={j} className="flex-1 text-center">
                {(j - awal) % 2 === 0 ? dua(j) : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-stone-600">Lihat sebagai tabel</summary>
        <table className="mt-2 w-full max-w-xs text-left">
          <thead className="text-stone-500">
            <tr>
              <th className="py-1 font-normal">Jam (WIB)</th>
              <th className="py-1 text-right font-normal">Presensi</th>
            </tr>
          </thead>
          <tbody>
            {jam.map((j) => (
              <tr key={j} className="border-t border-stone-200">
                <td className="py-1">{dua(j)}.00–{dua(j + 1)}.00</td>
                <td className="py-1 text-right tabular-nums">{formatAngka(perJam[j])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
