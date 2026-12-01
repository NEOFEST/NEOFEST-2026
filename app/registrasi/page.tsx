import type { Metadata } from "next";

import DesainRegistrasi, { categorySlugs } from "@/components/registrasi/DesainRegistrasi";

export const metadata: Metadata = { title: "Pendaftaran" };
export const instant = false;
const programCategories = new Map([
  ["booth", "expo-program-studi"], ["tenant-iibfe", "tenant-iibfe"],
  ["itgt", "itgt"], ["workshop", "workshop"],
]);

export default async function Registrasi({
  searchParams,
}: {
  searchParams: Promise<{ program?: string | string[]; kategori?: string | string[] }>;
}) {
  const { kategori, program } = await searchParams;
  const selected = typeof kategori === "string" && categorySlugs.has(kategori)
    ? kategori : typeof program === "string" ? programCategories.get(program) : undefined;
  return <DesainRegistrasi activeKategori={selected} />;
}
