/**
 * Kupu-kupu kecil bergaya NEOFEST (oranye-kuning, garis cokelat) untuk layar
 * muat. Digambar langsung sebagai SVG (beberapa ratus byte) supaya tidak perlu
 * mengunduh file gambar. Sayap mengepak lewat CSS (.lm-sayap di layar-muat.css).
 */
export default function KupuKecil({ className = "" }: { className?: string }) {
  const sayap = (
    <>
      <path d="M20 15C13 2 3 2 3.5 10.5 4 17 12 17.5 20 16Z" fill="#f3620f" stroke="#6b2a00" strokeWidth="1.3" />
      <path d="M20 16.5C13.5 18 6.5 23.5 10 28.5 13.5 31 18 24.5 20 17.5Z" fill="#ffc20a" stroke="#6b2a00" strokeWidth="1.3" />
      <circle cx="10" cy="9.5" r="1.8" fill="#fff3d6" />
    </>
  );
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden="true" focusable="false">
      <g className="lm-sayap">{sayap}</g>
      {/* Cermin di <g> luar: transform CSS di .lm-sayap akan menimpa atribut transform. */}
      <g transform="matrix(-1 0 0 1 40 0)">
        <g className="lm-sayap">{sayap}</g>
      </g>
      <rect x="18.8" y="9" width="2.4" height="17" rx="1.2" fill="#3a1f00" />
      <path d="M19.5 9.5C18 5 16 4 15 4M20.5 9.5C22 5 24 4 25 4" fill="none" stroke="#3a1f00" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
