import AngkaNaik from "./AngkaNaik";
import { KARTU, TEKS_REDUP } from "./gaya";

const ANGKA = new Intl.NumberFormat("id-ID");

export function formatAngka(n: number): string {
  return ANGKA.format(n);
}

export default function KartuAngka({
  label,
  nilai,
  keterangan,
  sorot = false,
  ringkas = false,
}: {
  label: React.ReactNode;
  nilai: number;
  keterangan?: React.ReactNode;
  /** Tandai kartu (mis. hari ini) dengan garis oranye. */
  sorot?: boolean;
  /** Versi rapat untuk baris tiga kolom di HP. */
  ringkas?: boolean;
}) {
  return (
    <div className={`${KARTU} ${ringkas ? "p-3 sm:p-4" : "p-4"} ${sorot ? "border-[#f3620f]" : ""}`}>
      <p className={`${ringkas ? "text-xs sm:text-sm" : "text-sm"} ${TEKS_REDUP}`}>{label}</p>
      <p className={`mt-1 font-bold tabular-nums text-[#084973] ${ringkas ? "text-2xl sm:text-3xl" : "text-3xl"}`}>
        <AngkaNaik nilai={nilai} />
      </p>
      {keterangan && (
        <p className={`mt-1 text-xs ${sorot ? "font-bold text-[#ba4808]" : TEKS_REDUP}`}>{keterangan}</p>
      )}
    </div>
  );
}
