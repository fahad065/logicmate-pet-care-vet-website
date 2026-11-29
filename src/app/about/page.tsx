import Link from "next/link";
import { HeartHandshake, PawPrint, Sprout, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SafeImg } from "@/components/safe-img";
import { branches } from "@/data/pets";

export const metadata = { title: "About — Pawsley Pet Care" };

const timeline = [
  { year: "2011", text: "Dr. Sara Haddad opens a two-room vet clinic in Jumeirah, Dubai." },
  { year: "2015", text: "Grooming and boarding join; the Jumeirah clinic becomes a 24-hour pet hospital." },
  { year: "2018", text: "JLT and Abu Dhabi open, and our mobile vet starts visiting pets at home." },
  { year: "2021", text: "London and Austin — our first clinics outside the UAE." },
  { year: "2024", text: "Sydney and Nairobi open, and every clinic answers pet owners 24/7 by chat." },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero icon={PawPrint} eyebrow="Our story" title="About Pawsley" subtitle="Vets who take their time, prices you know in advance, and care that feels like family." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink">{branches.length} locations, one way of caring</h2>
          <p className="mt-4 leading-relaxed text-foreground/70">We started in Dubai with one rule: every pet gets the time it needs, and every owner knows the price before we start. Today our vets, nurses, groomers and carers look after dogs, cats, rabbits, birds and reptiles in five countries — and the rule hasn&apos;t changed.</p>
          <p className="mt-3 leading-relaxed text-foreground/70">Our clinics are Fear Free–minded: separate cat and dog areas, treats, no rushing, and gentle handling for nervous pets.</p>
        </div>
        <SafeImg src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=60" alt="Pawsley vet with a dog" className="h-80 w-full rounded-3xl object-cover" />
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          {[
            { icon: HeartHandshake, title: "Calm, kind handling", text: "Low-stress visits, cat-only rooms and time to settle before the exam." },
            { icon: Sprout, title: "Prevention first", text: "Health plans that spread the cost of vaccines and parasite care, so problems are caught early." },
            { icon: Users, title: "A team that stays", text: "Fair pay and ongoing training — the vet who knows your pet is usually the one you'll see." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-black/5 p-6">
              <v.icon className="size-7 text-gold-dark" />
              <h3 className="font-display mt-3 text-xl font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-foreground/65">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <h2 className="font-display text-3xl font-semibold text-ink">Our journey</h2>
        <ol className="mt-6 space-y-4 border-l-2 border-gold/60 pl-6">{timeline.map((t) => <li key={t.year}><p className="font-display text-xl font-semibold text-gold-dark">{t.year}</p><p className="text-foreground/70">{t.text}</p></li>)}</ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-white hover:bg-ink-soft">Services &amp; prices</Link>
          <Link href="/locations" className="rounded-full border border-black/15 px-6 py-2.5 text-sm font-bold text-ink hover:border-ink">Our clinics</Link>
        </div>
      </section>
    </div>
  );
}
