"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TAUTAN = [
  { href: "/", label: "Beranda" },
  { href: "/program", label: "Program" },
  { href: "/agenda", label: "Agenda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/ormawa", label: "Ormawa" },
];

export default function Navbar() {
  const path = usePathname();

  const butir = (kelas: string, onClick?: React.MouseEventHandler) =>
    TAUTAN.map(({ href, label }) => (
      <li key={href}>
        <Link
          href={href}
          onClick={onClick}
          aria-current={path === href ? "page" : undefined}
          className={`${kelas} aria-[current=page]:font-bold aria-[current=page]:text-aksen`}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <header className="border-b border-garis">
      <nav
        aria-label="Utama"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3"
      >
        <Link href="/" className="text-lg font-bold">
          NEOFEST 2026
        </Link>

        <ul className="hidden gap-6 md:flex">{butir("py-2")}</ul>

        {/* Menu HP: <details> bawaan HTML, tetap bisa dibuka tanpa JavaScript. */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-garis px-4 py-3 [&::-webkit-details-marker]:hidden">
            ☰ Menu
          </summary>
          <ul className="absolute right-0 z-10 mt-2 w-48 rounded border border-garis bg-latar p-2 shadow-lg">
            {/* Layout tidak dimuat ulang saat pindah halaman, jadi menu ditutup manual. */}
            {butir("block px-3 py-3", (e) =>
              e.currentTarget.closest("details")?.removeAttribute("open"),
            )}
          </ul>
        </details>
      </nav>
    </header>
  );
}
