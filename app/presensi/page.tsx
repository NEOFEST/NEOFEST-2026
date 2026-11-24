import type { Metadata } from "next";

export const metadata: Metadata = { title: "Presensi" };

export default function Presensi() {
  return (
    <section className="bg-neofest-latar text-neofest-utama min-h-screen py-10 px-6">
      <div className="max-w-2xl mx-auto rounded-lg border border-neofest-abu bg-neofest-section p-8 md:p-12">
        <h1 className="text-3xl font-bold mb-4">Presensi</h1>
        <p className="mb-6 text-neofest-abu-teks">
          Halaman presensi sedang disiapkan oleh tim terkait (PJ: Aulia) dan
          belum tersedia.
        </p>
        <p className="mb-6 text-neofest-abu-teks">
          Fitur presensi akan memakai akun Google untuk masuk. Integrasi OAuth
          belum aktif, jadi fitur ini masih tidak dapat digunakan.
        </p>
        <p className="text-neofest-abu-teks">
          Mohon tunggu pengumuman selanjutnya dari panitia Neofest.
        </p>
      </div>
    </section>
  );
}
