// Gaya bersama dashboard admin. Admin tidak punya desain Figma, jadi memakai
// bahasa visual halaman lain: warna Figma (kuning #FFC20A, oranye #F3620F,
// biru tua #084973, krem #FECB7C), judul PAGKAKI, teks Averia Libre, dan
// tombol bergradasi seperti "Simpan dan Masuk" di presensi.

export const FONT_JUDUL = "font-[Pagkaki,serif] uppercase tracking-[0.06em]";

export const KARTU =
  "adm-kartu rounded-[18px] border-2 border-[#fecb7c] bg-white shadow-[0_4px_0_#f6d9a3]";

export const JUDUL_KARTU = "font-bold text-[#084973]";

export const TEKS_REDUP = "text-[#6b5544]";

const TOMBOL =
  "inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2 text-sm font-bold transition-[translate,filter] duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#084973] motion-reduce:transition-none";

/** Aksi utama (Terapkan). */
export const TOMBOL_UTAMA = `${TOMBOL} bg-[#084973] text-white shadow-[0_3px_0_#04304d] hover:brightness-110`;

/** Aksi khas NEOFEST (Unduh CSV, Cetak): gradasi kuning seperti tombol presensi. */
export const TOMBOL_KUNING = `${TOMBOL} bg-linear-to-b from-[#ffc20a] to-[#cc9900] text-[#084973] shadow-[0_3px_0_#9a7400] hover:brightness-105`;

/** Aksi sekunder (Perbarui, Reset). */
// Teks oranye kecil memakai #ba4808 (oranye NEOFEST sedikit lebih tua) supaya
// kontrasnya ≥ 4,5:1 (WCAG AA); garis/batang/hiasan tetap #f3620f.
export const TOMBOL_GARIS = `${TOMBOL} border-2 border-[#f3620f] bg-white text-[#ba4808] hover:bg-[#fff4ea]`;

export const KOLOM_ISIAN =
  "w-full rounded-[10px] border-2 border-[#fecb7c] bg-[#fffaf0] px-3 py-2 text-[#1c1917] placeholder:text-[#a08872] focus:border-[#f3620f] focus:outline-none";

export const LABEL_ISIAN = "text-xs font-bold uppercase tracking-wider text-[#084973]";

/** Warna per kategori pengunjung, dipakai di kartu, grafik, dan lencana. */
export const WARNA_KATEGORI = {
  mahasiswa: { batang: "bg-[#f3620f]", lencana: "bg-[#fff0e6] text-[#ba4808] ring-[#f3620f]/40" },
  dosen: { batang: "bg-[#e0a800]", lencana: "bg-[#fff6d6] text-[#7a5800] ring-[#e0a800]/50" },
  umum: { batang: "bg-[#084973]", lencana: "bg-[#e6f0f7] text-[#084973] ring-[#084973]/30" },
} as const;
