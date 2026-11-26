"use client";
import { TOMBOL_KUNING } from "./gaya";

export default function TombolCetak() {
  return (
    <button type="button" onClick={() => window.print()} className={`${TOMBOL_KUNING} print:hidden`}>
      Cetak
    </button>
  );
}
