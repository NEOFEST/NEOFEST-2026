"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/admin", label: "Ringkasan" },
  { href: "/admin/pengunjung", label: "Pengunjung" },
  { href: "/admin/qr", label: "Kode QR" },
];

export default function NavAdmin() {
  const path = usePathname();
  return (
    <nav aria-label="Menu admin" className="print:hidden">
      <ul className="flex gap-1 border-b border-garis text-sm">
        {MENU.map(({ href, label }) => {
          const aktif = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={aktif ? "page" : undefined}
                className="-mb-px block border-b-2 border-transparent px-3 py-2 text-stone-600 hover:text-[#084973] aria-[current=page]:border-[#084973] aria-[current=page]:font-semibold aria-[current=page]:text-[#084973]"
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
