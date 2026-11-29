import Link from "next/link";
import { Stethoscope } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CountryPicker } from "@/components/country-picker";
import { ServiceTable } from "@/components/service-table";
import { branches, categories, countryCodeFrom, countryOf, defaultCountry, services, servicesAt } from "@/data/pets";
import { one } from "@/lib";

export const metadata = { title: "Services & prices — Pawsley Pet Care" };

export default async function ServicesPage({ searchParams }: PageProps<"/services">) {
  const sp = await searchParams;
  const code = countryCodeFrom(one(sp.country)) ?? defaultCountry;
  const c = countryOf(code);
  const offered = new Set(branches.filter((b) => b.country === code).flatMap((b) => servicesAt(b).map((s) => s.id)));
  return (
    <div>
      <PageHero icon={Stethoscope} eyebrow="Services & prices" title="Services & prices" subtitle="Prices marked “from” depend on your pet's weight or condition — we always give a written estimate before treatment." />
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <CountryPicker current={code} basePath="/services" />
        {categories.map((cat) => {
          const list = services.filter((s) => s.category === cat.id && offered.has(s.id));
          if (!list.length) return null;
          return (
            <div key={cat.id} id={cat.id} className="mt-12 scroll-mt-28">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold text-ink">{cat.name}</h2>
                <Link href={`/services/${cat.id}?country=${code.toLowerCase()}`} className="text-sm font-bold text-ink hover:text-gold-dark">More about {cat.name.toLowerCase()} →</Link>
              </div>
              <ServiceTable list={list} code={code} />
            </div>
          );
        })}
        <p className="mt-6 text-xs text-foreground/55">{c.taxNote} Services differ by location — see <Link href="/locations" className="underline">Locations</Link>.</p>
      </section>
    </div>
  );
}
