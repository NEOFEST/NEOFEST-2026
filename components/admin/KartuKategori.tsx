import type { Kategori } from "@/lib/presensi/kategori";
import AngkaNaik from "./AngkaNaik";
import { formatAngka } from "./KartuAngka";
import { KARTU, TEKS_REDUP, WARNA_KATEGORI } from "./gaya";

const JUDUL: Record<Kategori, string> = {
  mahasiswa: "Mahasiswa ITERA",
  dosen: "Dosen/Tendik ITERA",
  umum: "Pengunjung umum",
};

const KETERANGAN: Record<Kategori, string> = {
  mahasiswa: "",
  dosen: "Akun Google @itera.ac.id",
  umum: "Akun Google di luar domain ITERA",
};

/**
 * KPI per kategori (PRD AD-01). Mahasiswa dibandingkan target; umum tanpa target.
 * Angka = pengunjung unik (per email) di semua hari.
 */
export default function KartuKategori({
  kategori,
  nilai,
  target,
}: {
  kategori: Kategori;
  nilai: number;
  target?: number;
}) {
  const persen = target ? Math.min(100, Math.round((nilai / target) * 100)) : undefined;
  const tercapai = target !== undefined && nilai >= target;
  return (
    <div className={`${KARTU} relative overflow-hidden p-4 sm:p-5`}>
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-2 ${WARNA_KATEGORI[kategori].batang}`} />
      <p className={`pl-2 text-sm ${TEKS_REDUP}`}>{JUDUL[kategori]}</p>
      <p className="mt-1 pl-2 tabular-nums">
        <span className="text-4xl font-bold text-[#084973]">
          <AngkaNaik nilai={nilai} />
        </span>
        {target !== undefined && (
          <span className={`ml-1 text-base ${TEKS_REDUP}`}>/ {formatAngka(target)} target</span>
        )}
      </p>
      {target !== undefined && persen !== undefined ? (
        <div className="mt-3 pl-2">
          <div
            role="progressbar"
            aria-label={`Kehadiran mahasiswa menuju target ${formatAngka(target)}`}
            aria-valuemin={0}
            aria-valuemax={target}
            aria-valuenow={nilai}
            className="h-3 overflow-hidden rounded-full bg-[#fde3cc]"
          >
            <div className={`adm-tumbuh-x h-full rounded-full ${WARNA_KATEGORI[kategori].batang}`} style={{ width: `${persen}%` }} />
          </div>
          <p className={`mt-1.5 text-xs ${tercapai ? "adm-pop font-bold text-[#0f7a3a]" : TEKS_REDUP}`}>
            {tercapai ? "Target tercapai!" : `${persen}% dari target · kurang ${formatAngka(target - nilai)}`}
          </p>
        </div>
      ) : (
        <p className={`mt-3 pl-2 text-xs ${TEKS_REDUP}`}>{KETERANGAN[kategori]}</p>
      )}
    </div>
  );
}
