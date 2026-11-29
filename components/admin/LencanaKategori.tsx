import { LABEL_KATEGORI } from "@/lib/admin/csv";
import type { Kategori } from "@/lib/presensi/kategori";
import { WARNA_KATEGORI } from "./gaya";

export default function LencanaKategori({ kategori }: { kategori: Kategori }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ring-1 ${WARNA_KATEGORI[kategori].lencana}`}
    >
      {LABEL_KATEGORI[kategori]}
    </span>
  );
}
