import type { Metadata } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "NEOFEST 2026", template: "%s | NEOFEST 2026" },
  description:
    "Website resmi NEOFEST KM ITERA 2026: Explore, Create and Celebrate.",
};

const pagkaki = localFont({
  src: "../public/fonts/pagkaki-regular.woff2",
  variable: "--font-pagkaki",
  display: "swap",
});
const averia = localFont({
  src: [
    { path: "../public/fonts/averia-libre-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/averia-libre-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-averia",
  display: "swap",
});
const kreon = localFont({
  src: "../public/fonts/kreon-latin.woff2",
  variable: "--font-kreon",
  weight: "400 700",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`h-full antialiased ${pagkaki.variable} ${averia.variable} ${kreon.variable}`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-[1280px] flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
