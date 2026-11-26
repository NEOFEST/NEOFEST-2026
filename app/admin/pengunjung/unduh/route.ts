import { connection, type NextRequest } from "next/server";
import { presensiKeCsv } from "@/lib/admin/csv";
import { filterDariParam } from "@/lib/admin/filter";
import { pilihSumber } from "@/lib/admin/sumber";

export async function GET(request: NextRequest) {
  await connection(); // selalu saat request, jangan diprerender saat build
  const sumber = pilihSumber();
  if (!sumber) return new Response("Not Found", { status: 404 });

  const filter = filterDariParam(Object.fromEntries(request.nextUrl.searchParams));
  const [gerbang, presensi] = await Promise.all([
    sumber.daftarGerbang(),
    sumber.daftarPresensi(filter),
  ]);

  const nama = [
    "presensi-neofest",
    sumber.jenis === "contoh" ? "CONTOH" : null,
    filter.tanggal ?? "semua-hari",
  ]
    .filter(Boolean)
    .join("-");

  return new Response(presensiKeCsv(presensi, gerbang), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${nama}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
