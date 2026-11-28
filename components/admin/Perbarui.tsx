"use client";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";

/** Memuat ulang data server tiap `detik` detik dan lewat tombol. */
export default function Perbarui({ detik = 60 }: { detik?: number }) {
  const router = useRouter();
  const [memuat, mulai] = useTransition();

  useEffect(() => {
    const id = setInterval(() => mulai(() => router.refresh()), detik * 1000);
    return () => clearInterval(id);
  }, [router, detik]);

  return (
    <button
      type="button"
      onClick={() => mulai(() => router.refresh())}
      disabled={memuat}
      className="rounded-md border border-garis bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-[#084973] hover:text-[#084973] disabled:opacity-60 print:hidden"
    >
      {memuat ? "Memperbarui…" : "Perbarui"}
    </button>
  );
}
