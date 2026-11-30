import type { Metadata } from "next";
import { Suspense } from "react";
import BilahNavigasi from "@/components/BilahNavigasi";
import Footer from "@/components/Footer";
import LayarMuat from "@/components/LayarMuat";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "NEOFEST 2026", template: "%s | NEOFEST 2026" },
  description:
    "Website resmi NEOFEST KM ITERA 2026: Explore, Create and Celebrate.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <LayarMuat />
        <Suspense fallback={null}>
          <BilahNavigasi />
        </Suspense>
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-8 pt-[calc(77px+2rem)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
