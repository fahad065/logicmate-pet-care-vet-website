import Link from "next/link";
import { priceLabel, type CountryCode, type Service } from "@/data/pets";

export function ServiceTable({ list, code }: { list: Service[]; code: CountryCode }) {
  return (
    <div className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-white">
      {list.map((s) => (
        <div key={s.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-bold text-ink">{s.name}</p>
            <p className="text-sm text-foreground/60">{s.detail}</p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <p className="font-display text-lg font-semibold text-ink">{priceLabel(s, code)}</p>
            <Link href={`/book?service=${s.id}`} className="rounded-full border border-ink/20 px-4 py-1.5 text-xs font-bold text-ink hover:border-gold-dark hover:text-gold-dark">Book</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
