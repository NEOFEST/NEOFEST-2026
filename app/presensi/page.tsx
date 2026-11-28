import type { Metadata } from "next";
import { preload } from "react-dom";
import Presensi from "./Presensi";
import "./presensi.css";

export const metadata: Metadata = {
  title: "Presensi",
  description: "Presensi pengunjung NEOFEST 2026 dengan akun Google.",
};

// Font judul dan teks presensi dimuat sejak awal halaman (bukan menunggu CSS),
// supaya judul "Satu Langkah" tidak bergeser saat font datang (CLS).
const FONT = ["/fonts/pagkaki-regular.woff2", "/fonts/averia-libre-400.woff2", "/fonts/averia-libre-700.woff2"];

export default function Halaman() {
  for (const href of FONT) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <Presensi />;
}
