"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import LayarMuat from "@/components/LayarMuat";
import BilahNavigasi from "@/components/BilahNavigasi";

// Chrome publik (LayarMuat, bilah progres, Navbar, Footer) dipakai konsisten
// di semua halaman publik seperti layout dev; sedangkan kanvas full-bleed
// (/, /registrasi, /agenda) mengisi lebar penuh di bawah fixed Navbar (77px).
function isFullBleed(path: string): boolean {
  return path === "/" || path === "/registrasi" || path === "/agenda";
}

export default function Chrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const fullBleed = isFullBleed(path);

  return (
    <>
      <LayarMuat />
      <Suspense fallback={null}>
        <BilahNavigasi />
      </Suspense>
      <Navbar />
      <main
        className={
          fullBleed
            ? "w-full flex-1 pt-[77px]"
            : "mx-auto w-full max-w-5xl flex-1 px-4 pb-8 pt-[calc(77px+2rem)]"
        }
      >
        {children}
      </main>
      <Footer />
    </>
  );
}
