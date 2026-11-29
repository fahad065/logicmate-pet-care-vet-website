"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck, Siren } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Field } from "@/components/field";
import { Success } from "@/components/success";
import { branchOf, branches, money, priceLabel, serviceOf, servicesAt } from "@/data/pets";

const nightsBetween = (a: string, b: string) => {
  if (!a || !b) return 0;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000);
  return n > 0 ? n : 0;
};

export function BookingForm() {
  const params = useSearchParams();
  const preService = serviceOf(params.get("service"));
  const preBranch = branchOf(params.get("location")) ?? (preService ? branches.find((b) => servicesAt(b).includes(preService)) : undefined) ?? branches[0];
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    location: preBranch.slug,
    service: preService && servicesAt(preBranch).includes(preService) ? preService.id : "",
    species: preBranch.species[0] as string, petName: "", breed: "", age: "", weight: "",
    date: "", checkout: "", address: "", name: "", phone: "", email: "", notes: "",
  });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));
  const b = branchOf(form.location) ?? branches[0];
  const svc = serviceOf(form.service);
  const stay = svc?.unit === "night";
  const nights = stay ? nightsBetween(form.date, form.checkout) : 0;
  const mobile = b.kind === "Mobile vet";

  function changeLocation(slug: string) {
    const nb = branchOf(slug) ?? branches[0];
    setForm((f) => ({ ...f, location: nb.slug, service: servicesAt(nb).some((s) => s.id === f.service) ? f.service : "", species: nb.species.includes(f.species as never) ? f.species : nb.species[0] }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Demo site — no backend and no payment. Simulates a network round trip only.
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setDone(true);
  }

  if (done) {
    return (
      <Success title="Request sent" onReset={() => setDone(false)} resetLabel="Book another appointment">
        Thanks, {form.name.split(" ")[0] || "there"} — your request for <strong>{svc?.name.toLowerCase() ?? "an appointment"}</strong>
        {form.petName ? <> for {form.petName}</> : null} at {b.name.replace("Pawsley ", "")} is with our team. We&apos;ll confirm the time by
        {form.phone ? " WhatsApp or" : ""} email, usually within the hour while we&apos;re open. (Demo site — no booking was made.)
      </Success>
    );
  }

  return (
    <div>
      <PageHero icon={CalendarCheck} eyebrow="Book" title="Book an appointment" subtitle="Vet visits, vaccines, surgery, grooming, boarding and travel — pick a location and a service and we'll confirm the time." />
      <section className="mx-auto max-w-2xl px-5 py-14 sm:px-8">
        <Link href="/emergency" className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 hover:border-red-400">
          <Siren className="mt-0.5 size-5 shrink-0" /> <span><strong>Is it an emergency?</strong> Don&apos;t book online — call your nearest clinic or emergency line now. See emergency numbers →</span>
        </Link>
        <form onSubmit={submit} className="space-y-5 rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Location" required>
              <select value={form.location} onChange={(e) => changeLocation(e.target.value)} className="input">{branches.map((x) => <option key={x.slug} value={x.slug}>{x.name.replace("Pawsley ", "")} — {x.city}</option>)}</select>
            </Field>
            <Field label="Service" required>
              <select required value={form.service} onChange={(e) => set("service", e.target.value)} className="input">
                <option value="">Choose a service</option>
                {servicesAt(b).map((s) => <option key={s.id} value={s.id}>{s.name} — {priceLabel(s, b.country)}</option>)}
              </select>
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Pet" required>
              <select value={form.species} onChange={(e) => set("species", e.target.value)} className="input">{b.species.map((s) => <option key={s} value={s}>{s.replace(/s$/, "")}</option>)}</select>
            </Field>
            <Field label="Pet's name" required><input required value={form.petName} onChange={(e) => set("petName", e.target.value)} className="input" /></Field>
            <Field label="Breed"><input value={form.breed} onChange={(e) => set("breed", e.target.value)} placeholder="e.g. Labrador, mixed" className="input" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Age"><input value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="e.g. 3 yrs" className="input" /></Field>
              <Field label="Weight (kg)"><input inputMode="decimal" value={form.weight} onChange={(e) => set("weight", e.target.value)} placeholder="e.g. 12" className="input" /></Field>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {stay ? (
              <>
                <Field label="Check-in date" required><input required type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className="input" /></Field>
                <Field label="Check-out date" required><input required type="date" min={form.date || undefined} value={form.checkout} onChange={(e) => set("checkout", e.target.value)} className="input" /></Field>
              </>
            ) : (
              <Field label="Preferred date & time" required><input required type="datetime-local" value={form.date} onChange={(e) => set("date", e.target.value)} className="input" /></Field>
            )}
          </div>
          {mobile && <Field label="Home address (for the visit)" required><input required value={form.address} onChange={(e) => set("address", e.target.value)} placeholder={`We cover ${b.areas.slice(0, 4).join(", ")}…`} className="input" /></Field>}
          {svc && (
            <div className="rounded-2xl bg-sand p-4 text-sm text-foreground/80">
              {stay && nights > 0
                ? <p><strong>{nights} night{nights > 1 ? "s" : ""}</strong> × {money(svc.prices[b.country], b.country)} = <strong>{money(nights * svc.prices[b.country], b.country)}</strong> (50% deposit to confirm where required)</p>
                : <p>{svc.name}: <strong>{priceLabel(svc, b.country)}</strong>{mobile ? ` + home visit call-out ${priceLabel(serviceOf("home-visit")!, b.country)}` : ""}</p>}
              <p className="mt-1 text-xs text-foreground/60">{svc.from ? "The final price depends on your pet's weight or condition — we give a written estimate first. " : ""}Nothing is charged now.</p>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" required><input required value={form.name} onChange={(e) => set("name", e.target.value)} className="input" /></Field>
            <Field label="Phone / WhatsApp" required><input required type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Include your country code" className="input" /></Field>
          </div>
          <Field label="Email" required><input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" /></Field>
          <Field label="Anything we should know?"><textarea rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Reason for the visit, medication, nervous with other dogs…" className="input" /></Field>
          <button disabled={submitting} className="w-full rounded-full bg-gold py-3 text-sm font-bold text-ink hover:bg-gold-dark hover:text-white disabled:opacity-60">{submitting ? "Sending…" : "Request appointment"}</button>
        </form>
      </section>
    </div>
  );
}
