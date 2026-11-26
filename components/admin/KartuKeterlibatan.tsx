import { persenKeterlibatan } from "@/lib/admin/ringkasan";
import type { Keterlibatan } from "@/lib/admin/tipe";
import AngkaNaik from "./AngkaNaik";
import { formatAngka } from "./KartuAngka";
import { KARTU, TEKS_REDUP } from "./gaya";

const JUDUL: Record<Keterlibatan["jenis"], string> = {
  prodi: "Program Studi",
  ukm: "UKM",
  komunitas: "Komunitas",
};

/** PRD AD-01: persentase keterlibatan Prodi/UKM/Komunitas terhadap target (80%). */
export default function KartuKeterlibatan({ data, target }: { data: Keterlibatan; target: number }) {
  const persen = persenKeterlibatan(data.terlibat, data.total);
  const tercapai = persen >= target;
  const kurang = Math.max(0, Math.ceil((target / 100) * data.total) - data.terlibat);

  return (
    <div className={`${KARTU} p-4 sm:p-5`}>
      <div className="flex items-start justify-between gap-2">
        <p className={`text-sm ${TEKS_REDUP}`}>{JUDUL[data.jenis]}</p>
        <span
          className={`adm-pop rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap ring-1 ${tercapai ? "bg-[#e9f7ee] text-[#0f7a3a] ring-[#0f7a3a]/30" : "bg-[#fff0e6] text-[#c24a06] ring-[#f3620f]/40"}`}
        >
          {tercapai ? "Target tercapai" : "Belum tercapai"}
        </span>
      </div>
      <p className="mt-1 tabular-nums">
        <span className="text-3xl font-bold text-[#084973]">
          <AngkaNaik nilai={persen} akhiran="%" />
        </span>
        <span className={`ml-1.5 text-sm ${TEKS_REDUP}`}>
          {formatAngka(data.terlibat)} dari {formatAngka(data.total)}
        </span>
      </p>

      <div className="relative mt-3">
        <div
          role="progressbar"
          aria-label={`Keterlibatan ${JUDUL[data.jenis]}, target ${target}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={persen}
          className="h-3 overflow-hidden rounded-full bg-[#fde3cc]"
        >
          <div
            className={`adm-tumbuh-x h-full rounded-full ${tercapai ? "bg-linear-to-r from-[#ffc20a] to-[#0f9a4a]" : "bg-linear-to-r from-[#ffc20a] to-[#f3620f]"}`}
            style={{ width: `${persen}%` }}
          />
        </div>
        {/* Penanda garis target */}
        <span aria-hidden="true" className="absolute -top-1 -bottom-1 w-0.5 rounded bg-[#084973]" style={{ left: `${target}%` }} />
      </div>
      <p className={`mt-1.5 flex justify-between text-xs ${TEKS_REDUP}`}>
        <span>{tercapai ? "Melampaui target" : `Kurang ${formatAngka(kurang)} lagi`}</span>
        <span className="font-bold text-[#084973]">Target {target}%</span>
      </p>
    </div>
  );
}
