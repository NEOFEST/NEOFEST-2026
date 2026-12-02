"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { tambahAdmin } from "@/app/admin/kelola-admin/aksi";
import {
  JUDUL_KARTU,
  KARTU,
  KOLOM_ISIAN,
  LABEL_ISIAN,
  TEKS_REDUP,
  TOMBOL_UTAMA,
} from "@/components/admin/gaya";
import type { HasilTambahAdmin } from "@/lib/admin/tipe";

type StatusForm = HasilTambahAdmin | { status: "galat" } | null;

export default function FormTambahAdmin({ contoh }: { contoh: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [nama, setNama] = useState("");
  const [status, setStatus] = useState<StatusForm>(null);
  const [sedangProses, mulaiTransisi] = useTransition();

  function tanganiKirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    mulaiTransisi(async () => {
      try {
        const hasil = await tambahAdmin(email, nama);
        setStatus(hasil);
        if (hasil.status === "berhasil") {
          setEmail("");
          setNama("");
          router.refresh();
        }
      } catch {
        setStatus({ status: "galat" });
      }
    });
  }

  return (
    <section aria-labelledby="judul-form-admin" className={`${KARTU} p-4 sm:p-5`}>
      <h2 id="judul-form-admin" className={JUDUL_KARTU}>
        Tambah akun admin
      </h2>
      <p className={`mt-1 text-sm ${TEKS_REDUP}`}>
        Masukkan email Google panitia yang diizinkan membuka dashboard admin.
      </p>

      <form onSubmit={tanganiKirim} className="mt-4 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="email-admin" className={`block ${LABEL_ISIAN}`}>
            Email Google
          </label>
          <input
            id="email-admin"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama.nim@student.itera.ac.id"
            className={KOLOM_ISIAN}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="nama-admin" className={`block ${LABEL_ISIAN}`}>
            Nama panitia (opsional)
          </label>
          <input
            id="nama-admin"
            name="nama"
            type="text"
            autoComplete="name"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Mis. Rere (Divisi Acara)"
            className={KOLOM_ISIAN}
          />
        </div>

        <button type="submit" disabled={sedangProses} className={`${TOMBOL_UTAMA} w-full sm:w-auto`}>
          {sedangProses ? "Menambahkan…" : "Tambah Admin"}
        </button>
      </form>

      {status && (
        <div role="status" aria-live="polite" className="mt-4">
          {status.status === "berhasil" && (
            <div className="rounded-[12px] border-2 border-[#1b7a43]/40 bg-[#eaf9ef] px-4 py-3 text-sm text-[#12542d]">
              <p className="font-bold">✓ Admin berhasil ditambahkan</p>
              <p className="mt-0.5 break-all">
                {status.admin.nama ? `${status.admin.nama} (${status.admin.email})` : status.admin.email}
              </p>
              {contoh && (
                <p className="mt-1 text-xs opacity-85">
                  Mode data contoh: perubahan disimpan sementara di memori sesi dev sampai backend terpasang.
                </p>
              )}
            </div>
          )}

          {status.status === "sudah-ada" && (
            <div className="rounded-[12px] border-2 border-[#f3620f]/50 bg-[#fff4ea] px-4 py-3 text-sm text-[#7a3200]">
              <p className="font-bold">! Email sudah terdaftar</p>
              <p className="mt-0.5 break-all">
                {status.admin.email} sudah memiliki akses admin.
              </p>
            </div>
          )}

          {status.status === "email-tidak-valid" && (
            <div className="rounded-[12px] border-2 border-[#b42318]/40 bg-[#fef3f2] px-4 py-3 text-sm text-[#7a271a]">
              <p className="font-bold">✕ Format email tidak valid</p>
              <p className="mt-0.5">Periksa kembali alamat email yang dimasukkan.</p>
            </div>
          )}

          {status.status === "galat" && (
            <div className="rounded-[12px] border-2 border-[#b42318]/40 bg-[#fef3f2] px-4 py-3 text-sm text-[#7a271a]">
              <p className="font-bold">✕ Gagal menghubungi server</p>
              <p className="mt-0.5">Silakan coba beberapa saat lagi.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
