import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { supabaseTerkonfigurasi, tujuanAman } from "@/lib/supabase/konfigurasi";
import { buatClientServer } from "@/lib/supabase/server";
import TombolGoogle from "./TombolGoogle";

export const metadata: Metadata = { title: "Masuk" };

type Params = Promise<{ galat?: string; next?: string }>;

export default function Login({ searchParams }: { searchParams: Params }) {
  return (
    <>
      <h1 className="text-3xl font-bold">Masuk</h1>
      <p className="mt-4">Masuk pakai akun Google untuk presensi NEOFEST 2026.</p>
      <Suspense>
        <FormLogin searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function FormLogin({ searchParams }: { searchParams: Params }) {
  const { galat, next } = await searchParams;
  const tujuan = tujuanAman(next, "/akun");

  if (!supabaseTerkonfigurasi()) {
    return (
      <p role="status" className="mt-4 text-amber-700">
        Login Google belum dikonfigurasi. Hubungi panitia atau lengkapi konfigurasi Supabase.
      </p>
    );
  }

  const supabase = await buatClientServer();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) redirect(tujuan);

  return (
    <>
      {galat && (
        <p role="alert" className="mt-4 text-red-600">
          Login gagal. Coba lagi.
        </p>
      )}
      <div className="mt-6">
        <TombolGoogle next={next ? tujuan : undefined} />
      </div>
    </>
  );
}
