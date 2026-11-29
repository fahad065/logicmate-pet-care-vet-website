import Link from "next/link";
import { ArrowRight, HeartPulse, MessageCircle, PawPrint, ShieldCheck, Siren, Star, Stethoscope } from "lucide-react";
import { SafeImg } from "@/components/safe-img";
import { branches, categories, countryOf, defaultCountry, reviews, services, priceLabel } from "@/data/pets";

const popular = ["consultation", "vaccine-dog", "groom-medium", "boarding-dog"] as const;

export default function HomePage() {
  const code = defaultCountry;
  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-white">
        <SafeImg src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1800&q=60" alt="Happy dog and cat at Pawsley" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold"><PawPrint className="size-3.5" /> {branches.length} locations · 5 countries</span>
          <h1 className="font-display max-w-2xl text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl">Kind care for the ones who can&apos;t tell you where it hurts.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">Vet clinics, a 24-hour pet hospital, a mobile vet, grooming and boarding in Dubai, Abu Dhabi, London, Austin, Sydney and Nairobi — with clear prices and a written estimate before any treatment.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-ink hover:bg-gold-dark hover:text-white">Book an appointment <ArrowRight className="size-4" /></Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3 text-sm font-bold text-white hover:border-gold hover:text-gold">Services &amp; prices</Link>
            <Link href="/emergency" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 text-sm font-bold text-white hover:bg-red-700"><Siren className="size-4" /> Emergency</Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/60"><MessageCircle className="size-4 text-gold" /> Which vaccines does my puppy need? How much is boarding? Ask our chat assistant — any language, any hour.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">What we do</p>
        <h2 className="font-display mt-2 text-4xl font-semibold text-ink">Everything your pet needs, under one roof</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.id} href={`/services/${c.id}`} className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm hover:shadow-md">
              <div className="h-40 overflow-hidden"><SafeImg src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-ink">{c.name}</h3>
                <p className="mt-1 text-sm text-foreground/60">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">Popular prices</h2>
              <p className="text-sm text-foreground/60">Shown for {countryOf(code).name} — every country on the services page.</p>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1 text-sm font-bold text-ink hover:text-gold-dark">All prices <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((id) => { const s = services.find((x) => x.id === id)!; return (
              <div key={id} className="rounded-2xl bg-sand p-5">
                <p className="text-sm font-bold text-ink">{s.name}</p>
                <p className="font-display mt-1 text-2xl font-semibold text-gold-dark">{priceLabel(s, code)}</p>
              </div>
            ); })}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: Stethoscope, title: "Vets who take their time", text: "20-minute consultations, separate cat and dog waiting areas, and vets for rabbits, birds and reptiles too." },
              { icon: ShieldCheck, title: "No surprise bills", text: "A written estimate before any surgery or hospital stay, and a call before anything that would go over it." },
              { icon: HeartPulse, title: "There when it's urgent", text: "A 24-hour hospital in Dubai and on-call or partner emergency vets at every other location." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-black/5 p-6">
                <f.icon className="mb-3 size-7 text-gold-dark" />
                <h3 className="font-display text-xl font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <h2 className="font-display mb-6 text-3xl font-semibold text-ink">Find us</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((b) => (
            <Link key={b.slug} href={`/locations#${b.slug}`} className="rounded-2xl border border-black/5 bg-white p-5 hover:border-gold">
              <p className="text-sm text-foreground/55">{countryOf(b.country).flag} {b.kind}</p>
              <p className="font-display text-lg font-semibold text-ink">{b.name.replace("Pawsley ", "")}</p>
              <p className="mt-1 text-sm text-foreground/60">{b.city}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display mb-8 text-center text-4xl font-semibold text-ink">What pet parents say</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-3 flex gap-0.5 text-gold-dark">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <blockquote className="text-sm leading-relaxed text-foreground/75">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-bold text-ink">{r.name} · {r.place}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
