import type { Gerbang } from "@/lib/admin/tipe";
import { formatAngka } from "./KartuAngka";

/** Batang horizontal per gerbang, angka di ujung batang. */
export default function BarGerbang({
  data,
}: {
  data: { gerbang: Gerbang; jumlah: number }[];
}) {
  const maks = Math.max(1, ...data.map((d) => d.jumlah));
  if (data.length === 0) {
    return <p className="text-sm text-stone-500">Belum ada gerbang.</p>;
  }
  return (
    <ul className="space-y-3">
      {data.map(({ gerbang, jumlah }) => (
        <li key={gerbang.id} className="grid grid-cols-[minmax(7rem,auto)_1fr] items-center gap-3 text-sm">
          <span className="truncate text-stone-700">{gerbang.nama}</span>
          <span className="flex items-center gap-2">
            <span
              className="block h-5 rounded-r-[4px] bg-[#084973]"
              style={{ width: `${(jumlah / maks) * 85}%`, minWidth: jumlah > 0 ? 2 : 0 }}
            />
            <span className="tabular-nums text-teks">{formatAngka(jumlah)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
