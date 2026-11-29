// Google mengarahkan balik ke sini setelah login. Kode sekali pakai
// ditukar menjadi sesi (cookie), lalu pengguna diarahkan ke `next`.
import { NextResponse } from "next/server";
import { buatClientServer } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/akun";
  // Hanya izinkan path internal, cegah open redirect ke situs lain.
  const tujuan = next.startsWith("/") && !next.startsWith("//") ? next : "/akun";

  if (code) {
    const supabase = await buatClientServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${tujuan}`);
  }

  return NextResponse.redirect(`${origin}/login?galat=1`);
}
