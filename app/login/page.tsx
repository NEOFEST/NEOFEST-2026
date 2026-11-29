import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buatClientServer } from "@/lib/supabase/server";
import TombolGoogle from "./TombolGoogle";

export const metadata: Metadata = { title: "Masuk" };

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ galat?: string; next?: string }>;
}) {
  const { galat, next } = await searchParams;

  const supabase = await buatClientServer();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) redirect("/akun");

  return (
    <>
      <h1 className="text-3xl font-bold">Masuk</h1>
      <p className="mt-4">Masuk pakai akun Google untuk presensi NEOFEST 2026.</p>
      {galat && (
        <p role="alert" className="mt-4 text-red-600">
          Login gagal. Coba lagi.
        </p>
      )}
      <div className="mt-6">
        <TombolGoogle next={next} />
      </div>
    </>
  );
}
