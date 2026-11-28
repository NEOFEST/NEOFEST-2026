import type { Metadata } from "next";

import DesainRegistrasi from "@/components/registrasi/DesainRegistrasi";

export const metadata: Metadata = { title: "Pendaftaran" };

export default function Registrasi() {
  return <DesainRegistrasi />;
}
