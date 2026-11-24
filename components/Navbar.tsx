"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TAUTAN = [
  { href: "/", label: "Beranda" },
  { href: "/program", label: "Program" },
  { href: "/agenda", label: "Agenda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/ormawa", label: "Ormawa" },
  { href: "/registrasi", label: "Registrasi" },
];

export default function Navbar() {
  const path = usePathname();

  const butir = (kelas: string, onClick?: React.MouseEventHandler) =>
    TAUTAN.map(({ href, label }) => {
      const aktif = path === href;
      return (
        <li key={href}>
          <Link
            href={href}
            onClick={onClick}
            aria-current={aktif ? "page" : undefined}
            className={`
              rounded-full px-3 py-1.5 text-sm font-medium transition-colors
              ${kelas}
              ${aktif
                ? "bg-neofest-kuning text-neofest-utama"
                : "text-neofest-utama/90 hover:text-neofest-utama"
            }`}
          >
            {label}
          </Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-50 h-16 px-6 bg-neofest-kuning text-neofest-utama flex items-center">
      <nav aria-label="Utama" className="flex w-full items-center gap-4">
        {/* Merek: kotak [Logo] bergaris + judul + sub-judul */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 flex items-center justify-center rounded border-2 border-dashed border-neofest-utama/30 text-xs font-mono">
            [Logo]
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-neofest-utama">NEOFEST</span>
            <span className="text-xs text-neofest-utama/80">KM ITERA 2025</span>
          </div>
        </Link>

        {/* Nav tengah */}
        <ul className="flex-1 flex items-center justify-center gap-6 md:flex hidden">
          {butir("py-2")}
        </ul>

        {/* Tautan Presensi di kanan */}
        <Link href="/presensi" className="flex items-center gap-2 rounded-lg bg-neofest-utama px-3 py-1.5 font-semibold text-neofest-kuning transition-colors hover:bg-neofest-utama/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neofest-kuning focus-visible:ring-offset-2">
          <span className="flex h-5 w-5 items-center justify-center rounded border-2 border-dashed border-neofest-kuning">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </span>
          <span>[Presensi]</span>
        </Link>

        {/* Menu HP: <details> bawaan HTML, tetap bisa dibuka tanpa JavaScript. */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-white/40 px-4 py-3 [&::-webkit-details-marker]:hidden">
            ☰ Menu
          </summary>
          <ul className="absolute right-0 z-10 mt-2 w-48 rounded border border-neofest-utama/30 bg-neofest-kuning p-2 shadow-lg text-neofest-utama">
            {/* Layout tidak dimuat ulang saat pindah halaman, jadi menu ditutup manual. */}
            {butir("block px-3 py-3", (e) =>
              e.currentTarget.closest("details")?.removeAttribute("open")
            )}
          </ul>
        </details>
      </nav>
    </header>
  );
}
