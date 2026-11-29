// Font halaman Tentang (sesuai Figma). Hanya dimuat di /tentang, bukan di seluruh situs.
// PAGKAKI (font judul) bukan Google Font: di-host sendiri, lihat @font-face "Pagkaki" di app/globals.css.
import { Averia_Libre, Kreon, Texturina } from "next/font/google";

const averia = Averia_Libre({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--nf-averia",
  display: "swap",
});

const texturina = Texturina({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-texturina",
  display: "swap",
});

const kreon = Kreon({
  weight: "500",
  subsets: ["latin"],
  variable: "--nf-kreon",
  display: "swap",
});

export const fontTentang = `${averia.variable} ${texturina.variable} ${kreon.variable}`;
