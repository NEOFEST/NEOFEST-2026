"use client"; // Error boundary wajib Client Component

import Image from "next/image";
import { useEffect } from "react";
import { JUDUL_KARTU, KARTU, TEKS_REDUP, TOMBOL_UTAMA } from "@/components/admin/gaya";

// Tampil (di bawah header dashboard) kalau halaman admin gagal memuat data,
// mis. database tidak terjangkau. Pesan teknis tidak ditampilkan; di produksi
// Next.js menyamarkannya dan hanya memberi kode `digest` untuk dicocokkan di log.
export default function GalatAdmin({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <section role="alert" className={`${KARTU} flex flex-col items-center gap-3 px-5 py-10 text-center`}>
      <Image src="/presensi/kupu-oranye.svg" alt="" width={60} height={69} className="h-14 w-auto -rotate-12" />
      <h2 className={`${JUDUL_KARTU} text-lg`}>Data dashboard gagal dimuat</h2>
      <p className={`max-w-md text-sm ${TEKS_REDUP}`}>
        Periksa koneksi internet, lalu coba lagi. Kalau masih gagal, kemungkinan database sedang bermasalah: hubungi tim
        backend{digest ? " dan sertakan kode di bawah" : ""}.
      </p>
      {digest && <code className={`font-[JetBrains_Mono,monospace] text-xs ${TEKS_REDUP}`}>Kode: {digest}</code>}
      <button type="button" onClick={retry} className={`${TOMBOL_UTAMA} mt-2`}>
        ↻ Coba lagi
      </button>
    </section>
  );
}
