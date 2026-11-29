import Link from "next/link";
import { countries, type CountryCode } from "@/data/pets";

// Country chips: switch which country's rates and rules a page shows.
export function CountryPicker({ current, basePath, label = "Prices for" }: { current: CountryCode; basePath: string; label?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-foreground/50">{label}</span>
      {countries.map((c) => (
        <Link key={c.code} href={`${basePath}?country=${c.code.toLowerCase()}`} scroll={false}
          className={`rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${c.code === current ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-ink hover:border-ink"}`}>
          {c.flag} {c.name} <span className="opacity-60">· {c.currency}</span>
        </Link>
      ))}
    </div>
  );
}
