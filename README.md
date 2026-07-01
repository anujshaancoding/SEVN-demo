# SEVN — experiential travel demo

A concept site for **SEVN**, built for the Founding Engineer application. It's a small
luxury travel brand site with an **embedded AI concierge**: a guest describes the *feeling*
they want from a trip, and the concierge replies — WhatsApp-style — with an immersive,
design-led **journey**, not a price list.

Built by **Anuj Kumar** · anujshaan261@gmail.com

## The site (3 pages + a site-wide concierge)

| Route | What |
|-------|------|
| `/` | Editorial landing — hero, "Why SEVN" ethos, featured journeys, how-it-works, CTA |
| `/journeys` | The curated atlas — 8 destinations with a slide-over detail (moments, stay, pace) |
| `/plan` | The full AI concierge — describe a feeling, receive a journey (reads `?seed=`) |
| *(all pages)* | A floating **embedded concierge widget** — the "internal AI tool, embedded" pattern |

## What it shows

- **Product thinking, on-brand.** Editorial luxury UI (serif display + champagne palette), fully responsive, mapping directly to SEVN's "storytelling, emotional detail, aesthetics."
- **Real AI tool, the way SEVN asked.** A WhatsApp-style concierge — the exact pattern in the JD ("assistants, WhatsApp chatbots") — embedded on every page.
- **Deterministic core + optional LLM.** A reproducible engine (`src/lib/curate.ts`) maps a guest's words to one of 8 curated destinations and always returns a complete journey. A free **Groq (Llama 3.3)** layer writes it in SEVN's voice when a key is present — and the demo *never breaks* if the key or network is down; it falls back to the core.
- **Full-stack.** Next.js App Router, a typed API route (`/api/curate`), grounded + validated LLM output (no hallucinated properties).

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Works with **no API key** (deterministic curation). To enable the LLM layer:

```bash
cp .env.example .env.local
# add a free key from https://console.groq.com
# GROQ_API_KEY=gsk_...
```

Then restart `pnpm dev`. The journey card badge flips from **Curated core** → **AI-composed**.

## Build / deploy

```bash
pnpm build      # production build (clean)
```

Deploys to **Vercel** as-is (set `GROQ_API_KEY` in project env vars, optional).

## Where to look

| File | What |
|------|------|
| `src/lib/destinations.ts` | The curated atlas — 8 real luxury destinations, fully written |
| `src/lib/curate.ts` | Deterministic core — parse feeling → score → compose journey |
| `src/lib/groq.ts` | Groq enrichment, grounded in the atlas + validated, with fallback |
| `src/app/api/curate/route.ts` | The API endpoint |
| `src/components/ConciergeChat.tsx` | The WhatsApp-style chat (shared by the page + widget) |
| `src/components/ConciergeWidget.tsx` | The floating, site-wide embedded concierge |
| `src/components/JourneysExplorer.tsx` | The atlas grid + detail slide-over |
| `src/components/JourneyCard.tsx` | The journey artifact |

## Notes / scope

- The WhatsApp framing is conveyed by the UI. Wiring a real number is a small step in
  production (Twilio or the Meta WhatsApp Cloud API hitting this same `/api/curate`).
- Destinations and copy are illustrative, written to feel like SEVN — not real inventory.
