import type { NextRequest } from "next/server";
import { perbaruiSesi } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return perbaruiSesi(request);
}

export const config = {
  // Hanya jalur yang butuh sesi. Halaman publik tetap statis dan bisa di-cache.
  matcher: [
    "/presensi/:path*",
    "/admin/:path*",
    "/akun/:path*",
    "/login/:path*",
  ],
};
