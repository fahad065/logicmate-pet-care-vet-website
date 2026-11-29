import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CountryPicker } from "@/components/country-picker";
import { countryCodeFrom, countryOf, defaultCountry, priceLabel, serviceOf } from "@/data/pets";
import { one } from "@/lib";

export const metadata = { title: "Pet owner guide — Pawsley Pet Care" };

export default async function PetOwnersPage({ searchParams }: PageProps<"/pet-owners">) {
  const sp = await searchParams;
  const code = countryCodeFrom(one(sp.country)) ?? defaultCountry;
  const c = countryOf(code);
  const sections = [
    { id: "vaccines", title: "Vaccinations", body: c.vaccines, extra: `Annual dog vaccination ${priceLabel(serviceOf("vaccine-dog")!, code)} · cat ${priceLabel(serviceOf("vaccine-cat")!, code)} · puppy or kitten course ${priceLabel(serviceOf("puppy-course")!, code)}` },
    { id: "registration", title: "Microchip & registration", body: c.registration, extra: `Microchip & registration ${priceLabel(serviceOf("microchip")!, code)}` },
    { id: "travel", title: "Travelling with your pet", body: c.travel, extra: `Travel consultation & certificate ${priceLabel(serviceOf("travel-cert")!, code)} (government fees extra)` },
    { id: "insurance", title: "Pet insurance", body: c.insurance },
    { id: "payment", title: "Payment", body: `${c.payment} ${c.taxNote}` },
  ];
  return (
    <div>
      <PageHero icon={BookOpen} eyebrow="Pet owner guide" title="Vaccines, microchips & travel" subtitle="The rules are different in every country — pick yours." />
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <CountryPicker current={code} basePath="/pet-owners" label="Rules for" />
        <h2 className="font-display mt-10 text-2xl font-semibold text-ink">{c.flag} Pet care in {c.name}</h2>
        <div className="mt-5 space-y-4">
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="scroll-mt-28 rounded-2xl border border-black/5 bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">{s.body}</p>
              {s.extra && <p className="mt-3 text-sm font-bold text-gold-dark">{s.extra}</p>}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-foreground/60">Not sure what your pet needs? <Link href="/book?service=consultation" className="font-bold text-ink underline">Book a consultation</Link> and our vet will check their record.</p>
      </section>
    </div>
  );
}
