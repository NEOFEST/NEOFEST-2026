import { NextResponse } from "next/server";
import { buatClientServer } from "@/lib/supabase/server";

// POST (bukan GET) supaya tidak bisa dipicu lewat tautan/gambar dari situs lain.
export async function POST(request: Request) {
  const supabase = await buatClientServer();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
