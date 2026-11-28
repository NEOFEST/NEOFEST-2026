"use client";

import { usePathname } from "next/navigation";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/") {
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
