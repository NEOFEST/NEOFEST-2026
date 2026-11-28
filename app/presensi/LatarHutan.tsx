import Image from "next/image";

/** Latar hutan Figma. `redup`: lapisan hitam 70% + blur (layar form). */
export default function LatarHutan({ redup = false }: { redup?: boolean }) {
  return (
    <div className={`ps-latar-hutan${redup ? " ps-latar-hutan--redup" : ""}`} aria-hidden="true">
      <Image src="/presensi/hutan.webp" alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
    </div>
  );
}
