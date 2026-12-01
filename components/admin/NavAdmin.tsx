"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MENU = [
  { href: "/admin", label: "Ringkasan" },
  { href: "/admin/pengunjung", label: "Pengunjung" },
  { href: "/admin/scan", label: "Scan QR" },
  { href: "/admin/kelola-admin", label: "Tambah Admin" },
];

export default function NavAdmin() {
  const path = usePathname();
  const [terbuka, setTerbuka] = useState(false);
  const pembungkusRef = useRef<HTMLDivElement>(null);

  const menuAktif =
    MENU.find(({ href }) => (href === "/admin" ? path === href : path.startsWith(href))) ?? MENU[0];

  useEffect(() => {
    if (!terbuka) return;
    function tutupSaatKlikLuar(e: MouseEvent) {
      if (pembungkusRef.current && !pembungkusRef.current.contains(e.target as Node)) {
        setTerbuka(false);
      }
    }
    function tutupSaatEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setTerbuka(false);
    }
    document.addEventListener("mousedown", tutupSaatKlikLuar);
    document.addEventListener("keydown", tutupSaatEsc);
    return () => {
      document.removeEventListener("mousedown", tutupSaatKlikLuar);
      document.removeEventListener("keydown", tutupSaatEsc);
    };
  }, [terbuka]);

  return (
    <nav aria-label="Menu admin" className="print:hidden">
      {/* Tampilan mobile: dropdown */}
      <div ref={pembungkusRef} className="relative sm:hidden">
        <button
          type="button"
          aria-expanded={terbuka}
          aria-haspopup="true"
          aria-controls="menu-admin-mobile"
          onClick={() => setTerbuka((v) => !v)}
          className="flex w-full items-center justify-between gap-2 rounded-[14px] border-2 border-[#fecb7c] bg-[#fff6e3] p-1 text-sm font-bold text-[#084973] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#084973]"
        >
          <span className="rounded-[10px] bg-[#ba4808] px-4 py-2 text-white shadow-[0_3px_0_#7f3104]">
            {menuAktif.label}
          </span>
          <span className="flex items-center gap-1.5 pr-3 text-xs font-bold text-[#084973]">
            Menu
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`size-4 transition-transform duration-150 ${terbuka ? "rotate-180" : ""}`}
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </button>

        {terbuka && (
          <ul
            id="menu-admin-mobile"
            className="absolute right-0 left-0 z-20 mt-1.5 space-y-1 rounded-[14px] border-2 border-[#fecb7c] bg-[#fff6e3] p-1.5 text-sm shadow-[0_6px_16px_rgba(8,73,115,0.18)]"
          >
            {MENU.map(({ href, label }) => {
              const aktif = href === "/admin" ? path === href : path.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={aktif ? "page" : undefined}
                    onClick={() => setTerbuka(false)}
                    className="block rounded-[10px] px-4 py-2 font-bold text-[#084973] transition-colors hover:bg-[#fecb7c]/50 aria-[current=page]:bg-[#ba4808] aria-[current=page]:text-white aria-[current=page]:shadow-[0_3px_0_#7f3104]"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Tampilan desktop: tetap seperti semula */}
      <ul className="hidden gap-1 rounded-[14px] border-2 border-[#fecb7c] bg-[#fff6e3] p-1 text-sm sm:inline-flex">
        {MENU.map(({ href, label }) => {
          const aktif = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="flex-none">
              <Link
                href={href}
                aria-current={aktif ? "page" : undefined}
                className="block rounded-[10px] px-4 py-2 text-center font-bold whitespace-nowrap text-[#084973] transition-colors hover:bg-[#fecb7c]/50 aria-[current=page]:bg-[#ba4808] aria-[current=page]:text-white aria-[current=page]:shadow-[0_3px_0_#7f3104]"
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
