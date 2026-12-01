"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TAUTAN = [
  { href: "/", label: "Beranda" },
  { href: "/program", label: "Program" },
  { href: "/agenda", label: "Agenda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/registrasi", label: "Registrasi" },
];

function AccountIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.25" />
      <path d="M5.5 19c.55-2.85 2.75-4.5 6.5-4.5s5.95 1.65 6.5 4.5" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ) : (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export default function Navbar() {
  const path = usePathname();
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const menuTerbuka = openedPath === path;

  useEffect(() => {
    if (!menuTerbuka) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuTerbuka]);

  return (
    <header className="relative z-30 bg-[#ffbd12] text-[#084973] shadow-[0_1px_0_rgba(122,84,0,0.08)]">
      <nav aria-label="Utama" className="mx-auto flex h-[77px] w-full items-center justify-between gap-3 px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link
          href="/"
          aria-label="NEOFEST KM ITERA 2026"
          className="flex items-center gap-2.5 justify-self-start rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] sm:gap-3"
        >
          <Image unoptimized src="/images/Logo-Neofest.png" alt="" width={48} height={48} className="h-10 w-11 object-contain drop-shadow-[0_1px_2px_rgba(60,25,0,0.45)] sm:h-11 sm:w-12" priority />
          <span className="flex flex-col leading-none">
            <span className="font-[Pagkaki,serif] text-[19px] tracking-[0.16em] text-[#052E49] sm:text-[21px] sm:tracking-[0.18em]">
              NEOFEST
            </span>
            <span className="mt-1 font-[Cinzel_Decorative,serif] text-[10px] font-bold tracking-[0.02em] text-[#9A280A] sm:text-[12px]">
              KM ITERA 2026
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-9 font-[Averia_Libre,serif] text-[14px] tracking-[0.02em] lg:flex">
          {TAUTAN.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={path === href ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded px-2 font-bold text-[#052E49] transition-colors hover:text-[#084973] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 justify-self-end sm:gap-3">
          <Link
            href="/presensi"
            className="hidden h-11 items-center rounded-md border border-[#9A6E00] bg-[#f9b60d] px-5 font-[JetBrains_Mono,monospace] text-[14px] font-semibold tracking-wide text-[#052E49] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#f5aa00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] sm:inline-flex"
          >
            [Presensi]
          </Link>
          <Link
            href="/akun"
            aria-label="Akun"
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#052E49] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffbd12]"
          >
            <AccountIcon />
          </Link>
          <button
            type="button"
            aria-expanded={menuTerbuka}
            aria-controls="menu-navigasi-mobile"
            aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setOpenedPath((cur) => (cur === path ? null : path))}
            className="inline-flex h-11 items-center gap-1.5 rounded-md border border-[#084973]/40 bg-[#ffe07d] px-3 font-[Averia_Libre,serif] text-[14px] font-bold text-[#052E49] transition-colors hover:bg-[#ffd24d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] lg:hidden"
          >
            <MenuIcon open={menuTerbuka} />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {menuTerbuka && (
        <div
          id="menu-navigasi-mobile"
          className="border-t border-[#9A6E00]/30 bg-[#FFF4CC] px-4 py-3 shadow-md lg:hidden"
        >
          <ul className="flex flex-col gap-1 font-[Averia_Libre,serif] text-[15px]">
            {TAUTAN.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  onClick={() => setOpenedPath(null)}
                  className="flex min-h-11 items-center rounded-md px-3 font-bold text-[#052E49] transition-colors hover:bg-[#ffbd12]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] aria-[current=page]:bg-[#084973] aria-[current=page]:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="sm:hidden">
              <Link
                href="/presensi"
                onClick={() => setOpenedPath(null)}
                className="flex min-h-11 items-center rounded-md px-3 font-[JetBrains_Mono,monospace] text-[14px] font-semibold text-[#052E49] transition-colors hover:bg-[#ffbd12]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
              >
                [Presensi]
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
