"use client";

import { usePathname } from "next/navigation";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  // Halaman dengan kanvas Figma penuh menggambar navbar/footer sendiri di
  // dalam frame. Chrome global disembunyikan agar tidak menambah tinggi.
  if (path === "/" || path === "/registrasi") {
    return <>{children}</>;
  }
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
