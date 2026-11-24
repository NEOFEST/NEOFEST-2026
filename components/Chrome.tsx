"use client";

import { usePathname } from "next/navigation";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const HALAMAN_FIGMA = new Set(["/", "/tentang"]);

export default function Chrome() {
  const path = usePathname();
  if (HALAMAN_FIGMA.has(path)) {
    return null;
  }
  return (
    <>
      <Navbar />
      <Footer />
    </>
  );
}
