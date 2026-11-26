"use client";
import { useEffect, useRef, useState } from "react";

const FORMAT = new Intl.NumberFormat("id-ID");

/**
 * Angka yang "menghitung naik" (ANIMASI TAMBAHAN, branch FE-Admin-Animasi).
 * Pertama tampil: dari 0 ke nilai. Saat data diperbarui (tiap 60 detik):
 * dari angka yang sedang terlihat ke nilai baru, bukan dari 0. Pembaca layar
 * langsung membaca nilai akhir. Mati bila pengguna memilih "kurangi animasi".
 */
export default function AngkaNaik({ nilai, akhiran = "" }: { nilai: number; akhiran?: string }) {
  const [berjalan, setBerjalan] = useState<number | null>(null);
  // Angka yang sedang terlihat. Hanya diperbarui saat animasi benar-benar jalan,
  // jadi efek yang dijalankan dua kali (React Strict Mode) tetap mulai dari 0.
  const terlihat = useRef(0);

  useEffect(() => {
    const dari = terlihat.current;
    if (dari === nilai) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      terlihat.current = nilai;
      return;
    }

    const mulai = performance.now();
    const durasi = 900;
    let id = 0;
    const langkah = (t: number) => {
      const p = Math.min(1, (t - mulai) / durasi);
      const v = Math.round(dari + (nilai - dari) * (1 - (1 - p) ** 3));
      terlihat.current = v;
      setBerjalan(p < 1 ? v : null);
      if (p < 1) id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, [nilai]);

  return (
    <>
      <span aria-hidden="true" className="tabular-nums">
        {FORMAT.format(berjalan ?? nilai)}
        {akhiran}
      </span>
      <span className="sr-only">
        {FORMAT.format(nilai)}
        {akhiran}
      </span>
    </>
  );
}
