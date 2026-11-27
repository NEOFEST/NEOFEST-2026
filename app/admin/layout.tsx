import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FONT_JUDUL } from "@/components/admin/gaya";
import NavAdmin from "@/components/admin/NavAdmin";
import { modeDashboard } from "@/lib/admin/sumber";
import "./animasi.css";
import "./cetak.css";

export const metadata: Metadata = {
  title: { default: "Dashboard Admin", template: "%s | Admin NEOFEST 2026" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const mode = modeDashboard();
  if (mode === "tertutup") notFound();

  return (
    <div className="space-y-5 font-[Averia_Libre,serif] text-[#1c1917] sm:space-y-6">
      {/*
        Latar seperti halaman Program (Figma "Festival Sky"): lukisan langit biru ke
        kuning keemasan + garis awan putih. Menempel di layar (tidak ikut scroll),
        jadi kartu putih tetap terbaca di atasnya. m-0: space-y di pembungkus memberi
        margin bawah yang membuat latar berhenti sebelum bawah layar (garis putih).
      */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 m-0 bg-[#fde796] print:hidden">
        <Image src="/admin/langit.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
        <Image src="/admin/awan-garis.svg" alt="" width={1288} height={3309} className="absolute top-[18%] left-1/2 h-auto w-[140vw] max-w-none -translate-x-1/2 opacity-70 sm:w-[110vw]" />
      </div>

      <header className="relative overflow-hidden rounded-[24px] bg-[#084973] px-5 pt-6 pb-7 text-white shadow-[0_6px_0_#04304d] sm:px-8 sm:pt-8 sm:pb-9 print:hidden">
        {/* Hiasan: daun seperti footer situs, kupu-kupu seperti form presensi. */}
        <Image src="/images/Daun-Kiri.svg" alt="" width={72} height={118} className="adm-daun-kiri pointer-events-none absolute -bottom-3 left-0 h-[84px] w-auto opacity-80 sm:h-[110px]" />
        <Image src="/images/Daun-Kanan.svg" alt="" width={72} height={118} className="adm-daun-kanan pointer-events-none absolute -bottom-3 right-0 h-[84px] w-auto opacity-80 sm:h-[110px]" />
        <Image src="/presensi/kupu-oranye.svg" alt="" width={60} height={69} className="adm-kupu pointer-events-none absolute top-5 right-8 hidden h-[58px] w-auto rotate-12 sm:block" />

        {/* pl: beri jarak dari daun kiri supaya logo tidak menempel. */}
        <div className="relative flex items-center gap-3 pl-9 sm:gap-5 sm:pl-14">
          <Image src="/admin/logo-neofest.webp" alt="" width={64} height={64} className="adm-logo h-12 w-12 shrink-0 drop-shadow-[0_3px_2px_rgba(0,0,0,0.35)] sm:h-16 sm:w-16" />
          <div className="min-w-0">
            <p className="font-[Cinzel_Decorative,serif] text-[11px] font-bold tracking-wide text-[#ffc20a] sm:text-[13px]">
              Panitia NEOFEST KM ITERA 2026
            </p>
            <h1 className={`${FONT_JUDUL} mt-1 text-[26px] leading-none text-[#ffc20a] [text-shadow:0_3px_0_#04304d] sm:text-[40px]`}>
              Dashboard Presensi
            </h1>
            <p className="mt-2 text-sm text-[#d9e7f1] sm:text-base">4, 5 &amp; 11 Desember 2026</p>
          </div>
        </div>
      </header>

      {mode === "contoh" && (
        <p
          role="note"
          className="flex items-start gap-2 rounded-[14px] border-2 border-dashed border-[#f3620f] bg-[#fff4ea] px-4 py-3 text-sm text-[#7a3200] print:hidden"
        >
          <span aria-hidden="true" className="mt-0.5 font-bold">!</span>
          <span>
            <b>Data contoh.</b> Database belum terhubung: semua angka, nama, dan kode QR di halaman
            ini buatan, bukan data pengunjung. Kode QR contoh jangan dicetak untuk gerbang.
          </span>
        </p>
      )}

      <NavAdmin />
      {children}
    </div>
  );
}
