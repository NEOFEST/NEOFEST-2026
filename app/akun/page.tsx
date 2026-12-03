import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { supabaseTerkonfigurasi } from "@/lib/supabase/konfigurasi";
import { buatClientServer } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Akun" };

// Bagian yang membaca cookie sesi harus di dalam <Suspense> (Cache Components).
export default function Akun() {
  return (
    <>
      <h1 className="text-3xl font-bold">Akun</h1>
      <Suspense fallback={<p className="mt-6">Memuat…</p>}>
        <DataAkun />
      </Suspense>
    </>
  );
}

async function DataAkun() {
  if (!supabaseTerkonfigurasi()) {
    return (
      <p role="status" className="mt-6 text-amber-700">
        Fitur akun belum aktif karena konfigurasi Supabase belum diisi.
      </p>
    );
  }

  const supabase = await buatClientServer();
  // getClaims() memverifikasi token; jangan pakai getSession() untuk cek login di server.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login?next=/akun");

  const { data: profil } = await supabase
    .from("profil")
    .select("nama, email, peran")
    .eq("id", data.claims.sub)
    .single();

  return (
    <>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="font-bold">Nama</dt>
        <dd>{profil?.nama ?? "-"}</dd>
        <dt className="font-bold">Email</dt>
        <dd>{profil?.email ?? data.claims.email}</dd>
        <dt className="font-bold">Peran</dt>
        <dd>{profil?.peran ?? "-"}</dd>
      </dl>
      <form action="/auth/keluar" method="post" className="mt-8">
        <button type="submit" className="rounded border border-garis px-4 py-3">
          Keluar
        </button>
      </form>
    </>
  );
}
