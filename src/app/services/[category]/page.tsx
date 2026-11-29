import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, MapPin } from "lucide-react";
import { CountryPicker } from "@/components/country-picker";
import { SafeImg } from "@/components/safe-img";
import { ServiceTable } from "@/components/service-table";
import { branches, categories, countryCodeFrom, countryOf, defaultCountry, services, servicesAt } from "@/data/pets";
import { one } from "@/lib";

const NOTES: Record<string, string> = {
  consult: "Seen the same day for anything that can't wait. For emergencies, don't book — call your nearest clinic or emergency line now.",
  prevent: "We check your pet's record and tell you exactly what's due; vaccination cards are stamped at every visit.",
  surgery: "No food after 10 pm the night before, drop-off 8:00–8:30 am, home the same afternoon. The post-op check is free.",
  diagnostics: "Your vet calls you with the results the same day.",
  grooming: "Vaccines must be up to date. Most grooms take 2–3 hours — we message you when your pet is ready.",
  boarding: "Vaccines (plus kennel cough for dogs) and flea and worm treatment must be up to date. Bring their food and any medication.",
  travel: "Start early: at least 4 weeks before you fly, and several months for the EU, UK or Australia.",
  home: "Ideal for anxious or elderly pets and multi-pet homes. The call-out is added to the consultation or treatment price.",
};

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">) {
  const p = await params;
  const cat = categories.find((c) => c.id === p.category);
  return { title: cat ? `${cat.name} — Pawsley Pet Care` : "Services — Pawsley Pet Care" };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/services/[category]">) {
  const p = await params;
  const cat = categories.find((c) => c.id === p.category);
  if (!cat) notFound();
  const sp = await searchParams;
  const code = countryCodeFrom(one(sp.country)) ?? defaultCountry;
  const c = countryOf(code);
  const at = branches.filter((b) => b.country === code && servicesAt(b).some((s) => s.category === cat.id));
  const list = services.filter((s) => s.category === cat.id && at.some((b) => servicesAt(b).includes(s)));
  const elsewhere = [...new Set(branches.filter((b) => servicesAt(b).some((s) => s.category === cat.id)).map((b) => countryOf(b.country).name))];

  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <Link href={`/services?country=${code.toLowerCase()}`} className="text-sm text-foreground/60 hover:text-gold-dark">← All services in {c.name}</Link>
        <div className="mt-4 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="font-display text-4xl font-semibold text-ink">{cat.name}</h1>
            <p className="mt-2 text-foreground/65">{cat.blurb}</p>
            <div className="my-6"><CountryPicker current={code} basePath={`/services/${cat.id}`} /></div>
            {list.length ? <ServiceTable list={list} code={code} /> : <p className="rounded-2xl bg-sand p-5 text-sm text-foreground/70">Not offered in {c.name}. Available in {elsewhere.join(", ")}.</p>}
            <p className="mt-4 rounded-2xl border-l-4 border-gold bg-white p-4 text-sm text-foreground/75">{NOTES[cat.id]}</p>
            <p className="mt-3 text-xs text-foreground/55">{c.taxNote}</p>
          </div>
          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <SafeImg src={cat.image} alt={cat.name} className="h-56 w-full rounded-3xl object-cover" />
            {at.length > 0 && (
              <div className="rounded-2xl bg-ink p-5 text-sm text-white/85">
                <p className="font-bold text-white">Available at</p>
                <ul className="mt-2 space-y-1">{at.map((b) => <li key={b.slug}><Link href={`/locations#${b.slug}`} className="flex gap-2 hover:text-gold"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> {b.name.replace("Pawsley ", "")}</Link></li>)}</ul>
                <Link href={`/book?service=${list[0]?.id ?? ""}&location=${at[0].slug}`} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:bg-gold-dark hover:text-white"><CalendarCheck className="size-4" /> Book now</Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
