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

function MenuIcon({ terbuka }: { terbuka: boolean }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d={terbuka ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}

function MobileSidebar({
  terbuka,
  path,
  onClose,
}: {
  terbuka: boolean;
  path: string;
  onClose: () => void;
}) {
  return (
    <div id="menu-navigasi-mobile" className={`${terbuka ? "flex" : "hidden"} fixed inset-0 z-[60] lg:hidden`}>
      <button type="button" aria-label="Tutup menu navigasi" onClick={onClose} className="absolute inset-0 bg-black/55" />
      <aside aria-label="Menu navigasi mobile" className="relative flex h-full w-[min(78vw,350px)] flex-col bg-[#ffbd12] text-[#052E49] shadow-2xl">
        <div className="flex h-[77px] shrink-0 items-center justify-between border-b border-[#e0a300]/70 px-5">
          <Link href="/" onClick={onClose} aria-label="NEOFEST KM ITERA 2026" className="flex items-center gap-3">
            <Image unoptimized src="/images/Logo-Neofest.png" alt="" width={48} height={48} className="h-11 w-12 object-contain drop-shadow-[0_1px_2px_rgba(60,25,0,0.45)]" />
            <span className="flex flex-col leading-none">
              <span className="font-[Pagkaki,serif] text-[20px] tracking-[0.14em] text-[#052E49]">NEOFEST</span>
              <span className="mt-1 font-[Cinzel_Decorative,serif] text-[10px] font-bold tracking-[0.02em] text-[#9A280A]">KM ITERA 2026</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#052E49]"
          >
            <MenuIcon terbuka />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Navigasi mobile">
          <ul className="flex flex-col gap-1 font-[Averia_Libre,serif] text-[15px]">
            {TAUTAN.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onClose}
                  aria-current={path === href ? "page" : undefined}
                  className="flex min-h-11 items-center justify-between rounded-xl px-4 py-3 font-bold text-[#052E49] transition-colors hover:bg-[#084973] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] aria-[current=page]:bg-[#084973] aria-[current=page]:text-white"
                >
                  {label}
                  {path === href && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffc20a]" />}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/presensi"
                onClick={onClose}
                aria-current={path === "/presensi" ? "page" : undefined}
                className="flex min-h-11 items-center justify-between rounded-xl px-4 py-3 font-[JetBrains_Mono,monospace] text-[14px] font-semibold text-[#052E49] transition-colors hover:bg-[#084973] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] aria-[current=page]:bg-[#084973] aria-[current=page]:text-white"
              >
                [Presensi]
                {path === "/presensi" && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffc20a]" />}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="shrink-0 border-t border-[#e0a300]/70 bg-[#f9b60d] p-4">
          <Link
            href="/akun"
            onClick={onClose}
            aria-current={path === "/akun" ? "page" : undefined}
            className="flex min-h-11 items-center gap-3 rounded-xl px-2 py-2 font-[Averia_Libre,serif] text-[15px] font-bold text-[#052E49] transition-colors hover:bg-[#084973] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#084973] text-white">
              <AccountIcon />
            </span>
            <span>Akun</span>
          </Link>
        </div>
      </aside>
    </div>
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
            className="hidden h-11 items-center rounded-md border border-[#9A6E00] bg-[#f9b60d] px-5 font-[JetBrains_Mono,monospace] text-[14px] font-semibold tracking-wide text-[#052E49] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#f5aa00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] lg:inline-flex"
          >
            [Presensi]
          </Link>
          <Link
            href="/akun"
            aria-label="Akun"
            className="hidden h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#052E49] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffbd12] lg:flex"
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
            <MenuIcon terbuka={menuTerbuka} />
            <span>Menu</span>
          </button>
        </div>
        <MobileSidebar terbuka={menuTerbuka} path={path} onClose={() => setOpenedPath(null)} />
      </nav>
    </header>
  );
}
