import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tentang" };

import DesainTentang from "@/components/tentang/DesainTentang";

export default function Halaman() {
  return <DesainTentang />;
}
