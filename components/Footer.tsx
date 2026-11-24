import { situs } from "@/content/situs";

export default function Footer() {
  return (
    <footer className="bg-neofest-kuning text-neofest-utama">
      <div className="mx-auto max-w-[1280px] px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <section>
            <h2 className="text-xl font-bold">NEOFEST ITERA</h2>
            <p className="mt-2 text-sm">{situs.deskripsi}</p>
            <span
              className="inline-block mt-3 border border-neofest-utama/40 px-2 py-0.5 text-xs rounded"
            >
              {situs.badge}
            </span>
          </section>
          <section>
            <h2 className="text-xl font-bold">LOKASI &amp; SEKRETARIAT</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {situs.lokasi.map((baris) => (
                <li key={baris}>{baris}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold">KONTAK &amp; HOTLINE</h2>
            <address className="mt-2 text-sm not-italic">
              {/* Tautan kontak (mailto:/tel:) dan media (https:) dirender sebagai <a> agar dapat diklik. */}
              {situs.kontakTautan.map((item) => (
                <div key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </div>
              ))}
            </address>
          </section>
          <section>
            <h2 className="text-xl font-bold">KANAL MEDIA</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {situs.medosTautan.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="mt-12 border-t border-neofest-utama/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>{situs.hakCipta}</p>
          <div className="flex gap-4">
            {situs.tautanBawah.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
