import type { Metadata } from "next";
import Presensi from "./Presensi";
import "./presensi.css";

export const metadata: Metadata = {
  title: "Presensi",
  description: "Presensi pengunjung NEOFEST 2026 dengan akun Google.",
};

export default function Halaman() {
  return <Presensi />;
}
