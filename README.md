# Pawsley Pet Care — demo website

A static demo site for LogicMate's **Pet Care & Vet chatbot**. Pawsley is a made-up vet, grooming and boarding group with 8 locations: a 24-hour pet hospital, a clinic and a mobile vet in Dubai, and clinics in Abu Dhabi, London, Austin, Sydney and Nairobi. The site uses the same data as the chatbot's knowledge base (`src/data/pets.ts`), so every answer the bot gives matches what the site shows.

Pages: home · `/services?country=` (with `#category` anchors) · `/services/<category>?country=` · `/book` (`?service=&location=` preselect, price and boarding-nights estimate) · `/locations` (`#clinic` anchors) · `/pet-owners?country=` (vaccines, microchip, `#travel`, `#insurance`) · `/emergency` · `/policies` · `/about` · `/contact`.

Forms are mock: they wait 900 ms and show a success screen. Nothing is sent or charged.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Adding the chatbot
Paste the LogicMate embed code (Dashboard → the chatbot → Channels → Website) into `src/app/layout.tsx` where the comment says, then redeploy on Vercel.
