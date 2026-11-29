import { ScrollText } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { faqs, policies } from "@/data/pets";

export const metadata = { title: "Policies & FAQ — Pawsley Pet Care" };

export default function PoliciesPage() {
  return (
    <div>
      <PageHero icon={ScrollText} eyebrow="Policies & FAQ" title="Policies & FAQ" subtitle="Appointments, surgery, boarding, grooming and payment — in plain words." />
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {policies.map((p) => (
            <div key={p.title} className="rounded-2xl border border-black/5 bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-ink">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{p.body}</p>
            </div>
          ))}
        </div>
        <h2 className="font-display mt-14 text-3xl font-semibold text-ink">Frequently asked questions</h2>
        <div className="mt-5 divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
          {faqs.map((f) => (
            <details key={f.title} className="group p-5">
              <summary className="cursor-pointer list-none font-bold text-ink marker:hidden">{f.title}<span className="float-right text-gold-dark group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{f.body}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
