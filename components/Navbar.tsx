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
  return <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3.25" /><path d="M5.5 19c.55-2.85 2.75-4.5 6.5-4.5s5.95 1.65 6.5 4.5" /></svg>;
}

function MenuIcon({ terbuka }: { terbuka: boolean }) {
  return <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={terbuka ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>;
}

export default function Navbar() {
  const path = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  useEffect(() => {
    setMenuTerbuka(false);
  }, [path]);

  return <header className="fixed inset-x-0 top-0 z-50 bg-[#ffbd12] text-[#084973] shadow-[0_1px_0_rgba(122,84,0,0.08)]"><nav aria-label="Utama" className="relative mx-auto flex h-[77px] w-full items-center justify-between gap-4 px-5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
    <Link href="/" aria-label="NEOFEST KM ITERA 2026" className="flex items-center gap-3 justify-self-start"><Image src="/images/Logo-Neofest.png" alt="" width={48} height={48} className="h-11 w-12 object-contain" priority /><span className="flex flex-col leading-none"><span className="font-[Pagkaki,serif] text-[20px] tracking-[0.18em] text-white sm:text-[21px]">NEOFEST</span><span className="mt-1 font-[Cinzel_Decorative,serif] text-[11px] font-bold tracking-[0.02em] text-[#ef4827] sm:text-[12px]">KM ITERA 2026</span></span></Link>
    <ul className="hidden items-center gap-9 font-[Averia_Libre,serif] text-[14px] tracking-[0.02em] lg:flex">{TAUTAN.map(({ href, label }) => <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined} className="transition-colors hover:text-white aria-[current=page]:font-bold aria-[current=page]:text-white">{label}</Link></li>)}</ul>
    <div className="flex items-center gap-4 justify-self-end"><Link href="/presensi" className="hidden h-10 items-center rounded-md border border-[#f2ae06] bg-[#f9b60d] px-6 font-[JetBrains_Mono,monospace] text-[14px] font-medium tracking-wide text-[#084973] shadow-[inset_0_1px_2px_rgba(255,255,255,0.12)] transition-colors hover:bg-[#f5aa00] lg:flex">[Presensi]</Link><Link href="/akun" aria-label="Buka akun" className="hidden h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] lg:flex"><AccountIcon /></Link><button type="button" aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"} aria-expanded={menuTerbuka} aria-controls="menu-navigasi-mobile" onClick={() => setMenuTerbuka((terbuka) => !terbuka)} className="flex h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] lg:hidden"><MenuIcon terbuka={menuTerbuka} /></button></div>
    <div id="menu-navigasi-mobile" className={`${menuTerbuka ? "block" : "hidden"} absolute left-0 top-full w-full border-t border-[#e0a300] bg-[#ffbd12] px-5 pb-5 pt-3 shadow-lg lg:hidden`}><ul className="flex flex-col font-[Averia_Libre,serif] text-[16px]">{TAUTAN.map(({ href, label }) => <li key={href} className="w-full text-center"><Link href={href} aria-current={path === href ? "page" : undefined} className="block border-b border-[#e0a300]/60 py-3 transition-colors hover:text-white aria-[current=page]:font-bold aria-[current=page]:text-white">{label}</Link></li>)}<li className="w-full text-center"><Link href="/presensi" className="block border-b border-[#e0a300]/60 py-3 font-[JetBrains_Mono,monospace] text-[14px] transition-colors hover:bg-[#f5aa00] hover:text-white">[Presensi]</Link></li><li className="w-full text-center"><Link href="/akun" className="flex items-center justify-center gap-3 border-b border-[#e0a300]/60 py-3 transition-colors hover:bg-[#f5aa00] hover:text-white"><span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#084973] text-white"><AccountIcon /></span><span>Akun</span></Link></li></ul></div>
  </nav></header>;
}
