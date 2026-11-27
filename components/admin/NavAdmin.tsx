"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/admin", label: "Ringkasan" },
  { href: "/admin/pengunjung", label: "Pengunjung" },
  { href: "/admin/scan", label: "Scan QR" },
];

export default function NavAdmin() {
  const path = usePathname();
  return (
    <nav aria-label="Menu admin" className="print:hidden">
      <ul className="flex gap-1 overflow-x-auto rounded-[14px] border-2 border-[#fecb7c] bg-[#fff6e3] p-1 text-sm sm:inline-flex">
        {MENU.map(({ href, label }) => {
          const aktif = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="flex-1 sm:flex-none">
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
