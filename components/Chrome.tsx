"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import LayarMuat from "@/components/LayarMuat";
import BilahNavigasi from "@/components/BilahNavigasi";

// Chrome publik (LayarMuat, bilah progres, Navbar, Footer) dipakai konsisten
// di seluruh halaman publik (/, /registrasi, /tentang, /program, dll).
// /admin dikecualikan karena memiliki layout admin sendiri.
const ADMIN = "/admin";

function isAdmin(path: string): boolean {
  return path === ADMIN || path.startsWith(ADMIN + "/");
}

function isFullBleed(path: string): boolean {
  return (
    path === "/" ||
    path === "/registrasi" ||
    path === "/tentang" ||
    path === "/program" ||
    path === "/agenda"
  );
}

export default function Chrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const admin = isAdmin(path);
  const publik = !admin;

  return (
    <>
      {publik && (
        <>
          <LayarMuat />
          <Suspense fallback={null}>
            <BilahNavigasi />
          </Suspense>
          <Navbar />
        </>
      )}
      <main
        className={admin
          ? ""
          : isFullBleed(path)
          ? "w-full"
          : "max-w-5xl px-4 py-8"}
      >
        {children}
      </main>
      {publik && <Footer />}
    </>
  );
}
