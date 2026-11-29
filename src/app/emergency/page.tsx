import { Phone, Siren } from "lucide-react";
import { branches, countryOf } from "@/data/pets";

export const metadata = { title: "Pet emergency — Pawsley Pet Care" };

const signs = ["Trouble breathing or blue gums", "Collapse, fits or can't stand", "Heavy bleeding or a road accident", "Swollen, hard belly or retching without vomiting", "Straining and unable to pee", "Ate something poisonous: chocolate, grapes, raisins, onions, xylitol, medicine, rat poison", "Severe pain, or a sudden change you're worried about"];

export default function EmergencyPage() {
  return (
    <div>
      <section className="bg-red-600 py-14 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Siren className="mx-auto size-10" />
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">Pet emergency?</h1>
          <p className="mx-auto mt-3 max-w-xl text-white/90">Call now and come straight in — don&apos;t wait for an online reply. Keep your pet warm and still, and bring any packaging if they ate something.</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {branches.map((b) => (
            <div key={b.slug} className="rounded-2xl border border-black/5 bg-white p-5">
              <p className="text-sm text-foreground/55">{countryOf(b.country).flag} {b.city} · {b.kind}</p>
              <p className="font-display text-lg font-semibold text-ink">{b.name}</p>
              <p className="mt-2 text-sm text-foreground/75">{b.emergency}</p>
              {b.kind !== "Mobile vet" && <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="mt-3 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"><Phone className="size-4" /> {b.phone}</a>}
            </div>
          ))}
        </div>
        <h2 className="font-display mt-12 text-2xl font-semibold text-ink">Signs your pet needs a vet now</h2>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{signs.map((s) => <li key={s} className="rounded-xl bg-red-50 px-4 py-3 text-red-900">{s}</li>)}</ul>
        <p className="mt-6 text-sm text-foreground/60">Don&apos;t give human medicines or try to make your pet sick unless a vet tells you to.</p>
      </section>
    </div>
  );
}
