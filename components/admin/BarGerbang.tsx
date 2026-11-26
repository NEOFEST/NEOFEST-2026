import type { Gerbang } from "@/lib/admin/tipe";
import { formatAngka } from "./KartuAngka";
import { TEKS_REDUP } from "./gaya";

/** Batang horizontal per gerbang, angka di ujung batang. */
export default function BarGerbang({
  data,
}: {
  data: { gerbang: Gerbang; jumlah: number }[];
}) {
  const maks = Math.max(1, ...data.map((d) => d.jumlah));
  if (data.length === 0) {
    return <p className={`text-sm ${TEKS_REDUP}`}>Belum ada gerbang.</p>;
  }
  return (
    <ul className="space-y-3">
      {data.map(({ gerbang, jumlah }) => (
        <li key={gerbang.id} className="grid grid-cols-[minmax(6.5rem,auto)_1fr] items-center gap-3 text-sm">
          <span className="truncate">{gerbang.nama}</span>
          <span className="flex items-center gap-2">
            <span
              className="adm-tumbuh-x block h-5 rounded-r-[6px] bg-linear-to-r from-[#ffc20a] to-[#f3620f]"
              style={{ width: `${(jumlah / maks) * 80}%`, minWidth: jumlah > 0 ? 3 : 0 }}
            />
            <span className="font-bold tabular-nums text-[#084973]">{formatAngka(jumlah)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
