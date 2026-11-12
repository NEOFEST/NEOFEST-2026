import { situs } from "@/content/situs";

const KOSONG = <p className="italic opacity-70">Belum diisi panitia</p>;

function DaftarTautan({ data }: { data: { label: string; url: string }[] }) {
  if (data.length === 0) return KOSONG;
  return (
    <ul>
      {data.map(({ label, url }) => (
        <li key={url}>
          <a
            href={url}
            // tautan web (termasuk wa.me) dibuka di tab baru; tel: tidak
            {...(url.startsWith("http") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className="inline-block py-3 underline"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-garis text-sm">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-3">
        <section>
          <h2 className="font-bold">NEOFEST 2026</h2>
          <p>Diselenggarakan oleh {situs.penyelenggara}</p>
          {situs.alamat ? <address className="not-italic">{situs.alamat}</address> : KOSONG}
        </section>
        <section>
          <h2 className="font-bold">Narahubung</h2>
          <DaftarTautan data={situs.narahubung} />
        </section>
        <section>
          <h2 className="font-bold">Media Sosial</h2>
          <DaftarTautan data={situs.medsos} />
        </section>
      </div>
    </footer>
  );
}
