"use client";

export default function TombolCetak() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-md border border-garis bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-[#084973] hover:text-[#084973] print:hidden"
    >
      Cetak
    </button>
  );
}
