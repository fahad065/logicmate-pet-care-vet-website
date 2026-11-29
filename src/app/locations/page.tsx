import Link from "next/link";
import { Car, Clock, Globe2, MapPin, MessageCircle, PawPrint, Phone, ShieldCheck, Siren } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { branches, categories, countryOf } from "@/data/pets";

export const metadata = { title: "Locations — Pawsley Pet Care" };

export default function LocationsPage() {
  return (
    <div>
      <PageHero icon={MapPin} eyebrow="Locations" title="Our clinics" subtitle="A 24-hour pet hospital, clinics and a mobile vet in five countries." />
      <section className="mx-auto max-w-6xl space-y-6 px-5 py-14 sm:px-8">
        {branches.map((b) => {
          const c = countryOf(b.country);
          const mobile = b.kind === "Mobile vet";
          return (
            <article key={b.slug} id={b.slug} className="scroll-mt-28 rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-foreground/55">{c.flag} {c.name} · {b.kind}</p>
                  <h2 className="font-display text-2xl font-semibold text-ink">{b.name}</h2>
                </div>
                <Link href={`/book?location=${b.slug}`} className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:bg-gold-dark hover:text-white">Book here</Link>
              </div>
              <p className="mt-4 flex gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-800"><Siren className="mt-0.5 size-4 shrink-0" /> {b.emergency}</p>
              <div className="mt-5 grid gap-6 text-sm md:grid-cols-2">
                <ul className="space-y-2 text-foreground/75">
                  <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.address}</li>
                  <li className="flex gap-2"><Clock className="mt-0.5 size-4 shrink-0 text-gold-dark" /> <span>{b.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}</span></li>
                  <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.phone}</li>
                  <li className="flex gap-2"><MessageCircle className="mt-0.5 size-4 shrink-0 text-gold-dark" /> WhatsApp {b.whatsapp}</li>
                  <li className="flex gap-2"><Globe2 className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.languages.join(", ")}</li>
                  {!mobile && <li className="flex gap-2"><Car className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.parking}</li>}
                </ul>
                <div className="space-y-3 text-foreground/75">
                  <p><span className="font-bold text-ink">Services:</span> {categories.filter((k) => b.categories.includes(k.id)).map((k) => k.name).join(", ")}</p>
                  <p className="flex gap-2"><PawPrint className="mt-0.5 size-4 shrink-0 text-gold-dark" /> We see {b.species.join(", ").toLowerCase()}</p>
                  {b.areas.length > 0 && <p><span className="font-bold text-ink">Home visits in:</span> {b.areas.join(", ")}</p>}
                  {b.insurers.length > 0 && <p className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-dark" /> Insurance: {b.insurers.join(", ")}</p>}
                  {b.extras.length > 0 && <p><span className="font-bold text-ink">Also:</span> {b.extras.join(" · ")}</p>}
                  {!mobile && <a href={b.mapsUrl} target="_blank" rel="noreferrer" className="inline-block font-bold text-ink hover:text-gold-dark">Open in Maps →</a>}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
