"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import LayarMuat from "@/components/LayarMuat";
import BilahNavigasi from "@/components/BilahNavigasi";

// Halaman dengan kanvas Figma penuh (/, /registrasi, /tentang) menggambar
// navbar/footer sendiri di dalam frame. Chrome publik (LayarMuat, bilah
// progres, Navbar, Footer) tidak dipasang di sana dan tidak di /admin (layout
// admin sendiri, app/admin/layout.tsx, atur spacing dan chrome miliknya).
const ADMIN = "/admin";
const KANVAS = new Set(["/", "/registrasi"]);

function isAdmin(path: string): boolean {
  return path === ADMIN || path.startsWith(ADMIN + "/");
}

export default function Chrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const admin = isAdmin(path);
  const kanvas = KANVAS.has(path);
  const publik = !admin && !kanvas;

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
          : kanvas
          ? "w-full max-w-[1280px]"
          : "max-w-5xl px-4 py-8"}
      >
        {children}
      </main>
      {publik && <Footer />}
    </>
  );
}
