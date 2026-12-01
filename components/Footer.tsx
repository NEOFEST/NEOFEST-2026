"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

function Icon({ type }: { type: "instagram" | "mail" | "whatsapp" | "location" }) {
  const paths = {
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.6" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    mail: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
        <path d="m3.5 6.5 8.5 7 8.5-7" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.2 11.5a8.2 8.2 0 0 1-12 7.2L3.5 20l1.3-4.5A8.2 8.2 0 1 1 20.2 11.5Z" />
        <path d="M8.4 8.2c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.4 1.7 1.8.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.7-.1l1.7.8c.2.1.3.3.3.5 0 .6-.2 1.1-.6 1.4-.4.3-1.1.5-1.7.3-1.1-.3-2.5-1-3.7-2.2-1.1-1-2.1-2.4-2.5-3.4-.2-.6-.1-1.3.2-1.8Z" />
      </>
    ),
    location: (
      <>
        <path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.3" />
      </>
    ),
  }[type];

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
      {paths}
    </svg>
  );
}

function Contact({ icon, children }: { icon: "instagram" | "mail" | "whatsapp" | "location"; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 font-[Averia_Libre,serif] text-[12px] font-bold leading-tight text-[#052E49] sm:text-[13px]">
      <Icon type={icon} />
      <span>{children}</span>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const latarHalaman = pathname === "/program"
    ? { backgroundColor: "#fde299", backgroundImage: "url('/images/Bg-halaman.jpeg')" }
    : pathname === "/tentang"
      ? { backgroundColor: "#2a1f24", backgroundImage: "url('/tentang/latar-gua.svg')" }
      : undefined;

  return (
    <footer className="footer-design relative mt-auto bg-cover bg-bottom bg-no-repeat text-[#052E49]" style={latarHalaman}>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 block h-full w-full" viewBox="0 0 100 220" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="footer-surface" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffc21a" />
            <stop offset="48%" stopColor="#ffc21a" />
            <stop offset="100%" stopColor="#d49600" />
          </linearGradient>
        </defs>
        <path d="M0 20 C25 2 75 2 100 20 L100 220 L0 220 Z" fill="url(#footer-surface)" />
        <path d="M0 20 C25 2 75 2 100 20" stroke="#f47716" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative z-10 mx-auto grid min-h-[198px] max-w-[1280px] grid-cols-1 gap-8 px-8 pb-12 pt-8 sm:px-14 md:grid-cols-[1fr_1fr] md:gap-x-20 md:px-8 md:pt-8">
        <section>
          <div className="flex items-center gap-4">
            <Image unoptimized src="/images/Logo-Neofest.png" alt="" width={64} height={64} className="h-[58px] w-[64px] object-contain drop-shadow-[0_1px_2px_rgba(60,25,0,0.55)]" />
            <div className="flex flex-col leading-none">
              <span className="font-[Pagkaki,serif] text-[22px] tracking-[0.15em] text-[#052E49]">NEOFEST</span>
              <span className="mt-2 font-[Cinzel_Decorative,serif] text-[14px] font-bold tracking-tight text-[#9A280A]">KM ITERA 2026</span>
            </div>
          </div>
          <p className="mt-7 max-w-[440px] font-[Averia_Libre,serif] text-[12px] font-semibold leading-[1.35] text-[#052E49] sm:text-[13px]">
            Pesta karya, kompetisi inovasi, dan parade seni tahunan mahasiswa Institut
            <br className="hidden sm:block" /> Teknologi Sumatera persembahan resmi Kabinet KM ITERA.
          </p>
        </section>
        <section className="relative z-10 grid grid-cols-1 content-center gap-x-8 gap-y-5 sm:grid-cols-2">
          <Contact icon="instagram">Media sosial: menunggu</Contact>
          <Contact icon="mail">Email panitia: belum diumumkan</Contact>
          <Contact icon="whatsapp">Kontak panitia menyusul</Contact>
          <Contact icon="location">Lokasi: Kampus ITERA, Lampung Selatan.</Contact>
        </section>
      </div>
      <Image src="/images/Daun-Kiri.svg" alt="" width={90} height={100} className="pointer-events-none absolute bottom-0 left-0 h-[100px] w-[90px] object-contain" />
      <Image src="/images/Daun-Kanan.svg" alt="" width={90} height={100} className="pointer-events-none absolute bottom-0 right-0 h-[100px] w-[90px] object-contain" />
    </footer>
  );
}
