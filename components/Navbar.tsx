"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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

function MobileSidebar({
  terbuka,
  path,
  onClose,
}: {
  terbuka: boolean;
  path: string;
  onClose: () => void;
}) {
  return <div className={`${terbuka ? "flex" : "hidden"} fixed inset-0 z-[60] justify-end lg:hidden`}>
    <button type="button" aria-label="Tutup menu navigasi" onClick={onClose} className="absolute inset-0 bg-black/55" />
    <aside id="menu-navigasi-mobile" aria-label="Menu navigasi mobile" className="relative flex h-full w-[min(78vw,350px)] flex-col bg-[#ffbd12] text-[#084973] shadow-2xl">
      <div className="flex h-[77px] shrink-0 items-center justify-between border-b border-[#e0a300]/70 px-5">
        <Link href="/" onClick={onClose} aria-label="NEOFEST KM ITERA 2026" className="flex items-center gap-3">
          <Image src="/images/Logo-Neofest.png" alt="" width={48} height={48} className="h-11 w-12 object-contain" />
          <span className="flex flex-col leading-none"><span className="font-[Pagkaki,serif] text-[20px] tracking-[0.14em] text-white">NEOFEST</span><span className="mt-1 font-[Cinzel_Decorative,serif] text-[10px] font-bold tracking-[0.02em] text-[#ef4827]">KM ITERA 2026</span></span>
        </Link>
        <button type="button" aria-label="Tutup menu navigasi" onClick={onClose} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d]"><MenuIcon terbuka /></button>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Navigasi mobile">
        <ul className="flex flex-col gap-1 font-[Averia_Libre,serif] text-[15px]">
          {TAUTAN.map(({ href, label }) => <li key={href}><Link href={href} onClick={onClose} aria-current={path === href ? "page" : undefined} className="flex min-h-11 items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#084973] hover:text-white aria-[current=page]:bg-[#084973] aria-[current=page]:font-bold aria-[current=page]:text-white">{label}{path === href && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffc20a]" />}</Link></li>)}
          <li><Link href="/presensi" onClick={onClose} aria-current={path === "/presensi" ? "page" : undefined} className="flex min-h-11 items-center justify-between rounded-xl px-4 py-3 font-[JetBrains_Mono,monospace] text-[14px] transition-colors hover:bg-[#084973] hover:text-white aria-[current=page]:bg-[#084973] aria-[current=page]:font-bold aria-[current=page]:text-white">[Presensi]{path === "/presensi" && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffc20a]" />}</Link></li>
        </ul>
      </nav>
      <div className="shrink-0 border-t border-[#e0a300]/70 bg-[#f9b60d] p-4"><Link href="/akun" onClick={onClose} aria-current={path === "/akun" ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-2 py-2 font-[Averia_Libre,serif] text-[15px] font-bold transition-colors hover:bg-[#084973] hover:text-white"><span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#084973] text-white"><AccountIcon /></span><span>Akun</span></Link></div>
    </aside>
  </div>;
}

export default function Navbar() {
  const path = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  return <header className="fixed inset-x-0 top-0 z-50 bg-[#ffbd12] text-[#084973] shadow-[0_1px_0_rgba(122,84,0,0.08)]"><nav aria-label="Utama" className="relative mx-auto flex h-[77px] w-full items-center justify-between gap-4 px-5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
    <Link href="/" aria-label="NEOFEST KM ITERA 2026" className="flex items-center gap-3 justify-self-start"><Image src="/images/Logo-Neofest.png" alt="" width={48} height={48} className="h-11 w-12 object-contain" priority /><span className="flex flex-col leading-none"><span className="font-[Pagkaki,serif] text-[20px] tracking-[0.18em] text-white sm:text-[21px]">NEOFEST</span><span className="mt-1 font-[Cinzel_Decorative,serif] text-[11px] font-bold tracking-[0.02em] text-[#ef4827] sm:text-[12px]">KM ITERA 2026</span></span></Link>
    <ul className="hidden items-center gap-9 font-[Averia_Libre,serif] text-[14px] tracking-[0.02em] lg:flex">{TAUTAN.map(({ href, label }) => <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined} className="transition-colors hover:text-white aria-[current=page]:font-bold aria-[current=page]:text-white">{label}</Link></li>)}</ul>
    <div className="flex items-center gap-4 justify-self-end"><Link href="/presensi" className="hidden h-10 items-center rounded-md border border-[#f2ae06] bg-[#f9b60d] px-6 font-[JetBrains_Mono,monospace] text-[14px] font-medium tracking-wide text-[#084973] shadow-[inset_0_1px_2px_rgba(255,255,255,0.12)] transition-colors hover:bg-[#f5aa00] lg:flex">[Presensi]</Link><Link href="/akun" aria-label="Buka akun" className="hidden h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] lg:flex"><AccountIcon /></Link><button type="button" aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"} aria-expanded={menuTerbuka} aria-controls="menu-navigasi-mobile" onClick={() => setMenuTerbuka((terbuka) => !terbuka)} className="flex h-11 w-11 items-center justify-center rounded-md bg-[#084973] text-white transition-colors hover:bg-[#063b5d] lg:hidden"><MenuIcon terbuka={menuTerbuka} /></button></div>
    <MobileSidebar terbuka={menuTerbuka} path={path} onClose={() => setMenuTerbuka(false)} />
  </nav></header>;
}
