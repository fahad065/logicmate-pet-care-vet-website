import Link from "next/link";
import { Mail, MapPin, PawPrint } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { branches, categories } from "@/data/pets";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-gold text-ink"><PawPrint className="size-4" /></span>
            <span className="font-display text-xl font-semibold text-white">Pawsley</span>
          </div>
          <p className="text-sm leading-relaxed text-white/55">Vets, grooming and boarding in {branches.length} locations — kind care, clear prices, and a 24-hour hospital when it matters.</p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="Instagram" className="text-white/55 hover:text-gold"><FaInstagram className="size-5" /></a>
            <a href="#" aria-label="Facebook" className="text-white/55 hover:text-gold"><FaFacebook className="size-5" /></a>
            <a href="#" aria-label="WhatsApp" className="text-white/55 hover:text-gold"><FaWhatsapp className="size-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Services</h4>
          <ul className="space-y-2 text-sm">{categories.map((c) => <li key={c.id}><Link href={`/services/${c.id}`} className="hover:text-gold">{c.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Locations</h4>
          <ul className="space-y-2 text-sm">{branches.map((b) => <li key={b.slug}><Link href={`/locations#${b.slug}`} className="flex items-center gap-2 hover:text-gold"><MapPin className="size-4 shrink-0 text-gold" />{b.name.replace("Pawsley ", "")}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Appointments</h4>
          <p className="flex items-center gap-2 text-sm"><Mail className="size-4 text-gold" /> hello@pawsley.example</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link href="/emergency" className="font-bold text-red-300 hover:text-gold">Emergency numbers</Link></li>
            <li><Link href="/pet-owners" className="hover:text-gold">Vaccines, microchips &amp; travel</Link></li>
            <li><Link href="/policies" className="hover:text-gold">Policies &amp; FAQ</Link></li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-white/45">Prices marked &ldquo;from&rdquo; depend on your pet&apos;s weight or condition — we always give a written estimate first.</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/35">© {new Date().getFullYear()} Pawsley Pet Care. Demo site for illustrative purposes — not a real business.</div>
    </footer>
  );
}
