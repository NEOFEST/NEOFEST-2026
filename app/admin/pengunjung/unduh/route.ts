import { connection, type NextRequest } from "next/server";
import { namaBerkasCsv, presensiKeCsv } from "@/lib/admin/csv";
import { filterDariParam } from "@/lib/admin/filter";
import { ambilSumberAksi } from "@/lib/admin/sumber";

export async function GET(request: NextRequest) {
  await connection(); // selalu saat request, jangan diprerender saat build
  const akses = await ambilSumberAksi();
  if (!akses.ok) return new Response(akses.pesan, { status: akses.status });

  const filter = filterDariParam(Object.fromEntries(request.nextUrl.searchParams));
  const presensi = await akses.sumber.daftarPresensi(filter);
  const namaBerkas = namaBerkasCsv(akses.sumber.jenis, filter);

  return new Response(presensiKeCsv(presensi), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${namaBerkas}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
