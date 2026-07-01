import { DESTINATIONS } from "./destinations";
import { composeJourney, pickDestination } from "./curate";
import type { Journey, Moment } from "./types";

/**
 * Groq-backed enrichment. We let the LLM write SEVN's editorial voice, but we
 * GROUND it: it must choose from our real curated atlas and we validate every
 * field. Any failure (no key, bad JSON, hallucinated property) falls back to
 * the deterministic journey — so the demo is never broken, only ever richer.
 *
 * Get a free key at https://console.groq.com → set GROQ_API_KEY in .env.local
 */

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

const SYSTEM_PROMPT = `You are the concierge for SEVN — a luxury experiential travel house known for immersive, design-led journeys, storytelling, and emotional detail rather than transactional booking.

A guest will describe the *feeling* they want from a trip. Compose ONE journey in SEVN's voice: warm, literary, precise, never salesy, never using exclamation marks or the words "amazing", "unforgettable", "bucket list", or "paradise".

You MUST set "destinationId" to one of these exact ids (pick the single best fit for their feeling):
{{DESTINATIONS}}

Return ONLY valid JSON, no markdown, in exactly this shape:
{
  "destinationId": "<one id from the list>",
  "title": "<the place name, short>",
  "subtitle": "<one evocative line, max 90 chars>",
  "opening": "<2 sentences that reference the guest's own words and name the place>",
  "narrative": "<2-3 sentences painting the journey, SEVN voice>",
  "moments": [ {"title": "<short>", "description": "<1 sentence, specific and sensory>"}, ...exactly 3 ],
  "closing": "<1 warm sentence inviting them to take it further with their SEVN designer>"
}`;

interface LlmShape {
  destinationId: string;
  title: string;
  subtitle: string;
  opening: string;
  narrative: string;
  moments: Moment[];
  closing: string;
}

function isValid(x: unknown): x is LlmShape {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  const okMoments =
    Array.isArray(o.moments) &&
    o.moments.length >= 1 &&
    o.moments.every(
      (m) =>
        m &&
        typeof (m as Moment).title === "string" &&
        typeof (m as Moment).description === "string",
    );
  return (
    typeof o.destinationId === "string" &&
    typeof o.title === "string" &&
    typeof o.subtitle === "string" &&
    typeof o.opening === "string" &&
    typeof o.narrative === "string" &&
    typeof o.closing === "string" &&
    okMoments
  );
}

export async function curateWithGroq(input: string): Promise<Journey> {
  const key = process.env.GROQ_API_KEY;
  // No key → deterministic core. Same for any failure below.
  if (!key) return composeJourney(input);

  try {
    const atlas = DESTINATIONS.map(
      (d) =>
        `- ${d.id}: ${d.name} (${d.country}) — moods: ${d.moods.join("/")}; terrain: ${d.terrains.join("/")}`,
    ).join("\n");

    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.85,
        max_tokens: 900,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT.replace("{{DESTINATIONS}}", atlas) },
          { role: "user", content: input.slice(0, 600) },
        ],
      }),
      // keep the demo snappy; fall back if Groq is slow
      signal: AbortSignal.timeout(12_000),
    });

    if (!res.ok) return composeJourney(input);

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return composeJourney(input);

    const parsed = JSON.parse(content);
    if (!isValid(parsed)) return composeJourney(input);

    // Ground the LLM's choice in our real atlas. If it invented an id, fall back.
    const d = DESTINATIONS.find((x) => x.id === parsed.destinationId);
    if (!d) return composeJourney(input);

    const { signals } = pickDestination(input);
    const season =
      signals.season && d.seasons.includes(signals.season)
        ? signals.season
        : d.seasons[0];

    return {
      title: parsed.title || d.name,
      subtitle: parsed.subtitle || d.essence,
      destination: d.name,
      region: `${d.region}, ${d.country}`,
      season: season.charAt(0).toUpperCase() + season.slice(1),
      opening: parsed.opening,
      narrative: parsed.narrative,
      // trust the LLM's prose, but cap to 3 and keep the real stay/pace from our atlas
      moments: parsed.moments.slice(0, 3),
      stay: d.stay,
      pace: d.pace,
      bestFor: d.bestFor,
      closing: parsed.closing,
      source: "ai",
    };
  } catch {
    return composeJourney(input);
  }
}
