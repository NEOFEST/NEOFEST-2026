import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NavAdmin from "@/components/admin/NavAdmin";
import { modeDashboard } from "@/lib/admin/sumber";
import "./cetak.css";

export const metadata: Metadata = {
  title: { default: "Dashboard Admin", template: "%s | Admin NEOFEST 2026" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const mode = modeDashboard();
  if (mode === "tertutup") notFound();

  return (
    <div className="space-y-6">
      <div className="print:hidden">
        <p className="text-xs font-medium uppercase tracking-wider text-stone-500">Panitia</p>
        <h1 className="text-2xl font-bold text-[#084973]">Dashboard Presensi</h1>
      </div>

      {mode === "contoh" && <p
        role="note"
        className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 print:hidden"
      >
        <b>Data contoh.</b> Database belum terhubung: semua angka, nama, dan kode QR di
        halaman ini buatan, bukan data pengunjung. Kode QR contoh jangan dicetak untuk gerbang.
      </p>}

      <NavAdmin />
      {children}
    </div>
  );
}
