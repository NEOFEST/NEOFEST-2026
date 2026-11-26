const ANGKA = new Intl.NumberFormat("id-ID");

export function formatAngka(n: number): string {
  return ANGKA.format(n);
}

export default function KartuAngka({
  label,
  nilai,
  keterangan,
}: {
  label: string;
  nilai: number;
  keterangan?: string;
}) {
  return (
    <div className="rounded-lg border border-garis bg-white p-4">
      <p className="text-sm text-stone-600">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-teks">
        {formatAngka(nilai)}
      </p>
      {keterangan && <p className="mt-1 text-xs text-stone-500">{keterangan}</p>}
    </div>
  );
}
