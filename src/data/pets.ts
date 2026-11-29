// Pawsley Pet Care — demo vet clinic, grooming and boarding group.
// One source for the chatbot knowledge base and the demo website.
// Made-up company; prices are realistic "from" prices for each market.

export type CountryCode = "AE" | "GB" | "US" | "AU" | "KE";

export interface Country {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  vaccines: string;
  registration: string;
  travel: string;
  insurance: string;
  payment: string;
  taxNote: string;
}

export const countries: Country[] = [
  {
    code: "AE", name: "United Arab Emirates", flag: "🇦🇪", currency: "AED",
    vaccines: "Dogs: DHPPi + leptospirosis and rabies once a year (rabies is required by law). Cats: tricat (FVRCP) and rabies once a year. Puppies and kittens start at 8 weeks with 3 visits, 3–4 weeks apart.",
    registration: "Every dog and cat must be microchipped, vaccinated against rabies and registered with the municipality (Dubai Municipality or Abu Dhabi's ADAFSA). We microchip, register and give you the vaccination card at the same visit.",
    travel: "Taking a pet out of the UAE needs a microchip, a valid rabies vaccine, often a rabies antibody (titre) test, and an export health certificate and permit from MOCCAE. Rules depend on the destination — book a travel consultation at least 3 months before you fly (6 months for the EU and UK). Bringing a pet into the UAE needs an import permit from MOCCAE.",
    insurance: "You pay at the clinic and we fill in the claim form for your pet insurer the same day. We bill some insurers directly — ask your branch.",
    payment: "Card, Apple Pay, Google Pay or cash. Surgery and boarding need a 50% deposit when you book; we always give a written estimate first.",
    taxNote: "Prices include 5% VAT.",
  },
  {
    code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP",
    vaccines: "Dogs: DHP + leptospirosis once a year (DHP every 3 years), kennel cough on request. Cats: flu and enteritis once a year, FeLV for outdoor cats. Rabies only if your pet travels. Puppies and kittens start at 8–9 weeks with 2 visits, 2–4 weeks apart.",
    registration: "Dogs must be microchipped by 8 weeks old and cats by 20 weeks (England), with your details kept up to date on a chip database. We microchip at any consultation.",
    travel: "To take a dog or cat to the EU or Northern Ireland you need a microchip, a rabies vaccine at least 21 days before travel and an Animal Health Certificate issued by an Official Veterinarian within 10 days of travel (dogs going to some countries also need tapeworm treatment). Book a travel consultation at least 4 weeks before you go.",
    insurance: "We claim directly from most UK pet insurers (Petplan, ManyPets, Animal Friends, Direct Line and others) — you pay only your excess. For any other insurer you pay us and claim back.",
    payment: "Card, Apple Pay, Google Pay or cash. Payment is due at the end of the visit; ask about our Pawsley Health Plan to spread the cost of preventive care.",
    taxNote: "Prices include 20% VAT.",
  },
  {
    code: "US", name: "United States", flag: "🇺🇸", currency: "USD",
    vaccines: "Dogs: DHPP and rabies (rabies is required by Texas law), plus Bordetella and leptospirosis if they board, groom or go to daycare. Cats: FVRCP and rabies, FeLV for outdoor cats. Puppies and kittens start at 6–8 weeks with visits every 3–4 weeks until 16 weeks.",
    registration: "Austin requires dogs and cats over 4 months to have a current rabies vaccine and a microchip or City of Austin pet registration. We give you the rabies certificate and tag at the visit.",
    travel: "Most US states and airlines need a health certificate (CVI) issued within 10 days of travel. International travel needs a USDA-endorsed health certificate and often a rabies titre test — book at least 4 weeks ahead (several months for the EU, UK or Australia).",
    insurance: "You pay at the clinic and we send your insurer the invoice and records the same day. Trupanion members can use direct pay at our Austin clinic.",
    payment: "Card, Apple Pay, Google Pay, cash or CareCredit. Surgery and boarding need a deposit; we always give a written estimate first.",
    taxNote: "Prices are before any applicable sales tax on retail products.",
  },
  {
    code: "AU", name: "Australia", flag: "🇦🇺", currency: "AUD",
    vaccines: "Dogs: C3 at 6–8 weeks, C5 (adds kennel cough) at 12 and 16 weeks, then C5 once a year. Cats: F3 at 8, 12 and 16 weeks, then once a year; FIV for outdoor cats. Rabies isn't needed in Australia.",
    registration: "In NSW, dogs and cats must be microchipped by 12 weeks and registered on the NSW Pet Registry by 6 months. We microchip and help you register at the visit.",
    travel: "Leaving Australia needs an export permit and health certificate from the Department of Agriculture, and usually a rabies vaccine and titre test, depending on the destination. Coming back in is strict and can take 6+ months — book a travel consultation as early as possible.",
    insurance: "With Gap-Only Claiming (VetEpay) for most Australian pet insurers you pay only the gap at the counter. Otherwise you pay and claim back — we send your records the same day.",
    payment: "Card, Apple Pay, Google Pay, cash or VetPay. Surgery and boarding need a deposit; we always give a written estimate first.",
    taxNote: "Prices include GST.",
  },
  {
    code: "KE", name: "Kenya", flag: "🇰🇪", currency: "KES",
    vaccines: "Dogs: DHPPi + leptospirosis and rabies once a year (rabies is required by law). Cats: tricat (FVRCP) and rabies once a year. Puppies and kittens start at 6–8 weeks with 3 visits, 3–4 weeks apart.",
    registration: "Dogs must have a valid rabies vaccine and should be licensed with the county. We give you a stamped vaccination card at every visit, and microchip on request.",
    travel: "Taking a pet out of Kenya needs a microchip, a rabies vaccine at least 30 days old, a health certificate and an export permit from the Directorate of Veterinary Services — book at least 4 weeks before you fly (longer for the EU and UK, which need a titre test).",
    insurance: "Pet insurance isn't common in Kenya; if you have a policy, we give you an itemised invoice and records for your claim.",
    payment: "M-Pesa, card or cash. Surgery and boarding need a 50% deposit when you book; we always give a written estimate first.",
    taxNote: "Prices include 16% VAT.",
  },
];

export const countryOf = (code: CountryCode) => countries.find((c) => c.code === code)!;

export type CategoryId = "consult" | "prevent" | "surgery" | "diagnostics" | "grooming" | "boarding" | "travel" | "home";

export const categories: { id: CategoryId; name: string; blurb: string; image: string }[] = [
  { id: "consult", name: "Vet consultations", blurb: "Check-ups, sick-pet visits and second opinions with our vets.", image: img("photo-1628009368231-7bb7cfcb0def") },
  { id: "prevent", name: "Vaccinations & prevention", blurb: "Vaccines, microchips, flea, tick and worm treatment.", image: img("photo-1601758228041-f3b2795255f1") },
  { id: "surgery", name: "Surgery & dental", blurb: "Neutering, spaying, dental cleaning and routine surgery.", image: img("photo-1576201836106-db1758fd1c97") },
  { id: "diagnostics", name: "Diagnostics", blurb: "Blood tests, X-rays and ultrasound with same-day results.", image: img("photo-1581888227599-779811939961") },
  { id: "grooming", name: "Grooming", blurb: "Bath, cut, nails and de-shedding by qualified groomers.", image: img("photo-1516734212186-a967f81ad0d7") },
  { id: "boarding", name: "Boarding & daycare", blurb: "Overnight stays and doggy daycare with a vet on site.", image: img("photo-1548199973-03cce0bbc87b") },
  { id: "travel", name: "Pet travel", blurb: "Health certificates, titre tests and export paperwork.", image: img("photo-1534361960057-19889db9621e") },
  { id: "home", name: "Home visits", blurb: "Our mobile vet comes to you — ideal for anxious pets.", image: img("photo-1514888286974-6c03e2ca1dba") },
];

function img(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=60`;
}

export type ServiceId =
  | "consultation" | "emergency" | "vaccine-dog" | "vaccine-cat" | "puppy-course" | "microchip" | "parasite"
  | "neuter-dog" | "spay-dog" | "neuter-cat" | "spay-cat" | "dental"
  | "blood-test" | "xray"
  | "groom-small" | "groom-medium" | "groom-large" | "groom-cat" | "nail-trim"
  | "boarding-dog" | "boarding-cat" | "daycare"
  | "travel-cert" | "home-visit";

export interface Service {
  id: ServiceId;
  category: CategoryId;
  name: string;
  detail: string;
  /** "from" price — the final price depends on the pet's size, weight or condition. */
  from: boolean;
  unit?: string;
  prices: Record<CountryCode, number>;
}

export const services: Service[] = [
  { id: "consultation", category: "consult", name: "Consultation", detail: "A 20-minute appointment with a vet: full check-up, advice, and a plan for any problem. Second opinions welcome.", from: false, prices: { AE: 350, GB: 65, US: 75, AU: 95, KE: 2500 } },
  { id: "emergency", category: "consult", name: "Emergency consultation", detail: "Seen straight away, any time we're open (24/7 at our 24-hour hospitals). Treatment is quoted after the exam.", from: false, prices: { AE: 750, GB: 180, US: 175, AU: 250, KE: 6000 } },
  { id: "vaccine-dog", category: "prevent", name: "Annual dog vaccination", detail: "Health check plus the yearly booster your dog needs in this country.", from: false, prices: { AE: 350, GB: 75, US: 95, AU: 130, KE: 3000 } },
  { id: "vaccine-cat", category: "prevent", name: "Annual cat vaccination", detail: "Health check plus the yearly booster your cat needs in this country.", from: false, prices: { AE: 300, GB: 65, US: 85, AU: 115, KE: 2500 } },
  { id: "puppy-course", category: "prevent", name: "Puppy or kitten vaccination course", detail: "All first-year vaccine visits, health checks and a first worming and flea treatment.", from: false, prices: { AE: 900, GB: 140, US: 220, AU: 280, KE: 7500 } },
  { id: "microchip", category: "prevent", name: "Microchip & registration", detail: "Quick, no anaesthetic needed; we register the chip with your details.", from: false, prices: { AE: 250, GB: 25, US: 55, AU: 70, KE: 3500 } },
  { id: "parasite", category: "prevent", name: "Flea, tick & worm treatment", detail: "Monthly or 3-monthly protection, priced by weight.", from: true, unit: "dose", prices: { AE: 90, GB: 18, US: 25, AU: 30, KE: 1200 } },
  { id: "neuter-dog", category: "surgery", name: "Dog neuter (castration)", detail: "Day surgery with pre-anaesthetic check, pain relief, cone and a free post-op check. Priced by weight.", from: true, prices: { AE: 1600, GB: 350, US: 450, AU: 550, KE: 12000 } },
  { id: "spay-dog", category: "surgery", name: "Dog spay", detail: "Day surgery with pre-anaesthetic check, pain relief, cone and a free post-op check. Priced by weight.", from: true, prices: { AE: 2200, GB: 450, US: 550, AU: 700, KE: 15000 } },
  { id: "neuter-cat", category: "surgery", name: "Cat neuter", detail: "Day surgery, home the same afternoon.", from: false, prices: { AE: 900, GB: 120, US: 180, AU: 220, KE: 6000 } },
  { id: "spay-cat", category: "surgery", name: "Cat spay", detail: "Day surgery, home the same afternoon, with a free post-op check.", from: false, prices: { AE: 1200, GB: 150, US: 250, AU: 300, KE: 8000 } },
  { id: "dental", category: "surgery", name: "Dental scale & polish", detail: "Under general anaesthetic, with a full mouth check. Extractions are quoted after the exam.", from: true, prices: { AE: 1400, GB: 400, US: 600, AU: 750, KE: 10000 } },
  { id: "blood-test", category: "diagnostics", name: "Blood test", detail: "Full blood count and organ panel; results the same day.", from: false, prices: { AE: 550, GB: 120, US: 150, AU: 200, KE: 4500 } },
  { id: "xray", category: "diagnostics", name: "X-ray", detail: "Digital X-rays, read by our vets the same day. Sedation priced separately if needed.", from: true, prices: { AE: 600, GB: 250, US: 220, AU: 300, KE: 5000 } },
  { id: "groom-small", category: "grooming", name: "Full groom — small dog", detail: "Up to 10 kg: bath, blow-dry, cut, nails, ears and glands.", from: false, prices: { AE: 180, GB: 45, US: 60, AU: 70, KE: 2000 } },
  { id: "groom-medium", category: "grooming", name: "Full groom — medium dog", detail: "10–25 kg: bath, blow-dry, cut, nails, ears and glands.", from: false, prices: { AE: 250, GB: 60, US: 80, AU: 95, KE: 3000 } },
  { id: "groom-large", category: "grooming", name: "Full groom — large dog", detail: "Over 25 kg: bath, blow-dry, cut or de-shed, nails, ears and glands.", from: false, prices: { AE: 350, GB: 80, US: 110, AU: 130, KE: 4000 } },
  { id: "groom-cat", category: "grooming", name: "Cat groom", detail: "Bath or brush-out, de-matting and nails, by groomers trained for cats.", from: false, prices: { AE: 250, GB: 60, US: 85, AU: 100, KE: 2500 } },
  { id: "nail-trim", category: "grooming", name: "Nail trim", detail: "Walk-in during opening hours, no appointment needed.", from: false, prices: { AE: 60, GB: 15, US: 20, AU: 20, KE: 500 } },
  { id: "boarding-dog", category: "boarding", name: "Dog boarding", detail: "Private suite, two walks and play sessions a day, vet checks daily.", from: false, unit: "night", prices: { AE: 150, GB: 40, US: 55, AU: 60, KE: 1800 } },
  { id: "boarding-cat", category: "boarding", name: "Cat boarding", detail: "Quiet cat-only room away from dogs, vet checks daily.", from: false, unit: "night", prices: { AE: 90, GB: 25, US: 35, AU: 35, KE: 1200 } },
  { id: "daycare", category: "boarding", name: "Doggy daycare", detail: "7am–7pm supervised play in small groups by size; after a free temperament assessment.", from: false, unit: "day", prices: { AE: 120, GB: 32, US: 38, AU: 50, KE: 1500 } },
  { id: "travel-cert", category: "travel", name: "Pet travel consultation & certificate", detail: "Checks your pet's documents, vaccines and tests for the destination, and issues the health certificate. Government fees are extra.", from: true, prices: { AE: 900, GB: 180, US: 250, AU: 300, KE: 8000 } },
  { id: "home-visit", category: "home", name: "Home visit call-out", detail: "A vet visits your home — added to the price of the consultation or treatment.", from: false, prices: { AE: 300, GB: 95, US: 120, AU: 150, KE: 3000 } },
];

export const serviceOf = (id: string | undefined | null) => services.find((s) => s.id === id);

export type Species = "Dogs" | "Cats" | "Rabbits" | "Birds" | "Small pets" | "Reptiles";

export interface Branch {
  slug: string;
  name: string;
  city: string;
  country: CountryCode;
  kind: "24-hour hospital" | "Clinic" | "Mobile vet";
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: { days: string; time: string }[];
  emergency: string;
  /** Home-visit coverage (mobile vet); empty for a clinic. */
  areas: string[];
  categories: CategoryId[];
  species: Species[];
  languages: string[];
  insurers: string[];
  extras: string[];
  parking: string;
  mapsUrl: string;
}

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const branches: Branch[] = [
  {
    slug: "dubai-jumeirah", name: "Pawsley Pet Hospital Jumeirah", city: "Dubai", country: "AE", kind: "24-hour hospital",
    address: "Villa 32, Al Wasl Road, Jumeirah 2, Dubai", phone: "+971 4 555 0710", whatsapp: "+971 50 555 0710", email: "jumeirah@pawsley.example",
    hours: [{ days: "Clinic appointments, every day", time: "8:00 am – 10:00 pm" }, { days: "Emergencies", time: "24 hours, 7 days" }],
    emergency: "Open 24/7 for emergencies — call on the way so we're ready.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "boarding", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Birds", "Small pets", "Reptiles"], languages: ["English", "Arabic", "Hindi", "Tagalog"],
    insurers: ["Petsure", "AXA Pet", "Sukoon Pet"], extras: ["Separate cat and dog waiting rooms", "Pet pharmacy and food shop", "Pet taxi (AED 75 each way)"],
    parking: "Free parking in front of the villa.", mapsUrl: maps("Al Wasl Road Jumeirah 2 Dubai"),
  },
  {
    slug: "dubai-jlt", name: "Pawsley Vet Clinic JLT", city: "Dubai", country: "AE", kind: "Clinic",
    address: "Ground floor, Cluster X, Jumeirah Lake Towers, Dubai", phone: "+971 4 555 0720", whatsapp: "+971 50 555 0720", email: "jlt@pawsley.example",
    hours: [{ days: "Every day", time: "8:00 am – 9:00 pm" }],
    emergency: "Out of hours, go to Pawsley Pet Hospital Jumeirah (24/7), 15 minutes away.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Small pets"], languages: ["English", "Arabic", "Russian"],
    insurers: ["Petsure", "AXA Pet"], extras: ["Express grooming lane", "Pet pharmacy"],
    parking: "Free 2-hour parking in the Cluster X basement.", mapsUrl: maps("Cluster X Jumeirah Lake Towers Dubai"),
  },
  {
    slug: "dubai-mobile-vet", name: "Pawsley Mobile Vet Dubai", city: "Dubai", country: "AE", kind: "Mobile vet",
    address: "Home visits only — no clinic to visit", phone: "+971 4 555 0730", whatsapp: "+971 50 555 0730", email: "mobile@pawsley.example",
    hours: [{ days: "Monday – Saturday", time: "9:00 am – 7:00 pm" }],
    emergency: "The mobile vet doesn't do emergency visits — go to Pawsley Pet Hospital Jumeirah (24/7).",
    areas: ["Arabian Ranches", "Dubai Hills", "The Springs", "The Meadows", "Jumeirah Village", "Al Barsha", "Mirdif", "Downtown", "Dubai Marina", "Palm Jumeirah"],
    categories: ["consult", "prevent", "home"], species: ["Dogs", "Cats", "Rabbits"], languages: ["English", "Arabic"],
    insurers: [], extras: ["Vaccines, check-ups, microchips, blood samples and peaceful at-home euthanasia"],
    parking: "—", mapsUrl: maps("Dubai"),
  },
  {
    slug: "abu-dhabi-khalifa-city", name: "Pawsley Vet Clinic Khalifa City", city: "Abu Dhabi", country: "AE", kind: "Clinic",
    address: "Street 18, Khalifa City A, Abu Dhabi", phone: "+971 2 555 0740", whatsapp: "+971 50 555 0740", email: "abudhabi@pawsley.example",
    hours: [{ days: "Saturday – Thursday", time: "9:00 am – 9:00 pm" }, { days: "Friday", time: "2:00 pm – 9:00 pm" }],
    emergency: "Out of hours, call the clinic number — it forwards to our on-call vet.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "boarding", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Birds", "Small pets"], languages: ["English", "Arabic", "Urdu"],
    insurers: ["Petsure", "Sukoon Pet"], extras: ["Cat-only boarding wing", "Pet food delivery"],
    parking: "Free parking at the clinic.", mapsUrl: maps("Khalifa City A Abu Dhabi"),
  },
  {
    slug: "london-clapham", name: "Pawsley Vets Clapham", city: "London", country: "GB", kind: "Clinic",
    address: "88 Clapham High Street, London SW4 7UL", phone: "+44 20 7946 0810", whatsapp: "+44 7700 900810", email: "clapham@pawsley.example",
    hours: [{ days: "Monday – Friday", time: "8:00 am – 8:00 pm" }, { days: "Saturday", time: "9:00 am – 5:00 pm" }, { days: "Sunday", time: "10:00 am – 2:00 pm" }],
    emergency: "Out of hours, call 020 7946 0899 — our partner 24-hour emergency hospital in Battersea, 10 minutes away.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "boarding", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Small pets"], languages: ["English", "Polish", "Spanish"],
    insurers: ["Petplan", "ManyPets", "Animal Friends", "Direct Line", "Agria"], extras: ["Doggy daycare (no overnight boarding)", "Official Veterinarians for Animal Health Certificates"],
    parking: "Pay-and-display parking on Clapham Park Road; Clapham Common tube 3 minutes' walk.", mapsUrl: maps("Clapham High Street London"),
  },
  {
    slug: "austin-south-lamar", name: "Pawsley Animal Hospital South Lamar", city: "Austin", country: "US", kind: "Clinic",
    address: "2410 S Lamar Blvd, Austin, TX 78704", phone: "+1 512 555 0820", whatsapp: "+1 512 555 0821", email: "austin@pawsley.example",
    hours: [{ days: "Monday – Friday", time: "7:00 am – 7:00 pm" }, { days: "Saturday", time: "8:00 am – 4:00 pm" }, { days: "Sunday", time: "Boarding pick-up only, 4:00 – 6:00 pm" }],
    emergency: "Out of hours, call (512) 555-0899 — our partner 24-hour emergency hospital on Research Blvd.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "boarding", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Small pets"], languages: ["English", "Spanish"],
    insurers: ["Trupanion (direct pay)", "Nationwide", "Healthy Paws", "Embrace", "Lemonade"], extras: ["Outdoor play yard", "Overnight staff on site for boarders"],
    parking: "Free parking lot behind the building.", mapsUrl: maps("2410 S Lamar Blvd Austin TX"),
  },
  {
    slug: "sydney-bondi-junction", name: "Pawsley Vet Bondi Junction", city: "Sydney", country: "AU", kind: "Clinic",
    address: "Shop 3, 120 Ebley Street, Bondi Junction NSW 2022", phone: "+61 2 5550 0830", whatsapp: "+61 491 570 830", email: "bondi@pawsley.example",
    hours: [{ days: "Monday – Friday", time: "8:00 am – 7:00 pm" }, { days: "Saturday", time: "8:00 am – 4:00 pm" }, { days: "Sunday", time: "9:00 am – 1:00 pm" }],
    emergency: "Out of hours, call (02) 5550 0899 — our partner 24-hour animal emergency centre in Rozelle.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Birds", "Small pets", "Reptiles"], languages: ["English", "Mandarin"],
    insurers: ["Bow Wow Meow", "RSPCA Pet Insurance", "Petplan Australia"], extras: ["Gap-Only Claiming (VetEpay)", "Puppy preschool on Saturdays"],
    parking: "2 hours free in the Eastgate car park; Bondi Junction station 5 minutes' walk.", mapsUrl: maps("Ebley Street Bondi Junction NSW"),
  },
  {
    slug: "nairobi-westlands", name: "Pawsley Vet Clinic Westlands", city: "Nairobi", country: "KE", kind: "Clinic",
    address: "Rhapta Road, Westlands, Nairobi", phone: "+254 20 555 0840", whatsapp: "+254 712 555 840", email: "nairobi@pawsley.example",
    hours: [{ days: "Monday – Saturday", time: "8:00 am – 7:00 pm" }, { days: "Sunday", time: "10:00 am – 2:00 pm" }],
    emergency: "Out of hours, call +254 712 555 899 — our on-call vet answers 24/7.",
    areas: [], categories: ["consult", "prevent", "surgery", "diagnostics", "grooming", "boarding", "travel"],
    species: ["Dogs", "Cats", "Rabbits", "Birds"], languages: ["English", "Swahili"],
    insurers: [], extras: ["Garden runs for boarders", "Pet taxi within Westlands, Lavington and Kileleshwa (KES 1,000 each way)"],
    parking: "Free parking in the compound.", mapsUrl: maps("Rhapta Road Westlands Nairobi"),
  },
];

export const branchOf = (slug: string | undefined | null) => branches.find((b) => b.slug === slug);
export const servicesAt = (b: Branch) => services.filter((s) => b.categories.includes(s.category) || (b.kind === "Mobile vet" && ["consultation", "vaccine-dog", "vaccine-cat", "microchip", "parasite", "blood-test"].includes(s.id)));

export const policies = [
  { title: "Appointments & cancellations", question: "How do I book, and what if I need to cancel?", body: "Book online, on WhatsApp or by phone. Please give 24 hours' notice to cancel or move a vet or grooming appointment, and 72 hours for surgery or boarding — later cancellations of surgery or boarding keep the deposit. Emergencies never need an appointment." },
  { title: "Before surgery", question: "How do I prepare my pet for surgery?", body: "No food after 10 pm the night before (water is fine until the morning); rabbits and small pets should keep eating. Drop-off is 8:00–8:30 am and most pets go home the same afternoon. We call you after the operation, and the post-op check is free." },
  { title: "Boarding & daycare rules", question: "What do I need for boarding or daycare?", body: "Vaccines must be up to date (dogs also need kennel cough/Bordetella at least 7 days before), flea and worm treatment within the last month, and dogs over 6 months must be neutered for group daycare. Bring their food and any medication; we give medication at no extra charge. Daycare starts with a free temperament assessment." },
  { title: "Grooming", question: "What should I know before grooming?", body: "Vaccines must be up to date. Heavily matted coats may need a short clip for your pet's comfort (we'll call you first), and we can't groom a pet that's very stressed or aggressive without sedation from our vets. Most grooms take 2–3 hours; we message you when your pet is ready." },
  { title: "Estimates & payment", question: "Will I know the price before treatment?", body: "Always. We give a written estimate before any surgery, dental or hospital stay, and call you before doing anything that would go over it. Payment is due at the end of the visit; surgery and boarding need a deposit when you book." },
  { title: "Medicines & repeat prescriptions", question: "How do I get repeat medication?", body: "Request it on WhatsApp or by phone at least 48 hours ahead; we can only prescribe for pets our vets have examined in the last 12 months. Collect from the clinic, or we deliver locally for a small fee." },
  { title: "Results & records", question: "How do I get test results or my pet's records?", body: "Your vet calls you with blood test and X-ray results the same day. Vaccination records, invoices and full medical histories are emailed on request, free of charge, usually within one working day." },
  { title: "End of life care", question: "Do you help when it's time to say goodbye?", body: "Yes, gently and without rushing. Our vets can talk it through with you, arrange a quiet appointment at the end of the day or at home, and organise individual or shared cremation. Call your branch and we'll take care of everything." },
];

export const faqs = [
  { title: "Do you see exotic pets?", body: "Rabbits and small pets at every clinic. Birds at Jumeirah, Khalifa City, Bondi Junction and Westlands; reptiles at Jumeirah and Bondi Junction, where we have an exotics vet — please book a longer appointment." },
  { title: "Can I bring a stray or rescue animal?", body: "Yes. We check strays for a microchip for free, and give registered rescue groups a discount on neutering and vaccines — ask your branch." },
  { title: "Do you offer a wellness or health plan?", body: "Yes — the Pawsley Health Plan spreads the cost of yearly vaccines, flea, tick and worm treatment and two check-ups into monthly payments, with 10% off other treatment and grooming. Ask at reception to join." },
  { title: "Can I wait while my pet is groomed?", body: "For nail trims and express washes, yes. For a full groom we'll message you when your pet is ready — pets are calmer when their owners aren't waiting in the room." },
  { title: "Do you sell pet food?", body: "Yes, prescription diets and good-quality everyday food at every clinic. We can order anything we don't have in stock within 2 working days." },
];

export const reviews = [
  { name: "Layla A.", place: "Dubai", text: "Messaged at 2am because our puppy ate grapes — got the 24-hour hospital address straight away and they were ready when we arrived." },
  { name: "Tom H.", place: "London", text: "Knew exactly what our dog needed for the trip to France and the certificate was done in one visit." },
  { name: "Wanjiru K.", place: "Nairobi", text: "Booked boarding over WhatsApp, got the vaccine list I needed, and our cat came home happy." },
];

export const countryCodeFrom = (v: string | undefined | null): CountryCode | undefined => {
  const up = (v ?? "").toUpperCase();
  return countries.some((c) => c.code === up) ? (up as CountryCode) : undefined;
};
export const defaultCountry: CountryCode = "AE";

export function money(amount: number, code: CountryCode): string {
  return new Intl.NumberFormat("en", { style: "currency", currency: countryOf(code).currency, maximumFractionDigits: 0 }).format(amount).replace(/ /g, " ");
}

export const priceLabel = (s: Service, code: CountryCode) =>
  `${s.from ? "from " : ""}${money(s.prices[code], code)}${s.unit ? ` a ${s.unit}` : ""}`;
