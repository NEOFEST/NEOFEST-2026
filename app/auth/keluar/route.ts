import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { asalRequest, supabaseTerkonfigurasi } from "@/lib/supabase/konfigurasi";

// POST (bukan GET) supaya tidak bisa dipicu lewat tautan/gambar dari situs lain.
export async function POST(request: Request) {
  const origin = asalRequest(request);
  const response = NextResponse.redirect(new URL("/", origin), { status: 303 });
  response.headers.set("Cache-Control", "no-store");

  if (supabaseTerkonfigurasi()) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll(daftar) {
            daftar.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options);
              try {
                cookieStore.set(name, value, options);
              } catch {
                // Sudah ditulis ke response redirect.
              }
            });
          },
        },
      },
    );
    await supabase.auth.signOut();
  }

  return response;
}
