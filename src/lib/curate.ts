import { DESTINATIONS } from "./destinations";
import type { Destination, Journey, Mood, Season, Terrain } from "./types";

/**
 * Deterministic curation core.
 *
 * Given a guest's free-text "feeling", we parse it into structured signals,
 * score every destination, and compose a Journey. No network, no randomness —
 * the same prompt always yields the same journey. This is what the demo falls
 * back to when no LLM key is set, and what grounds the LLM when one is.
 */

const MOOD_WORDS: Record<Mood, string[]> = {
  quiet: ["quiet", "calm", "still", "peace", "peaceful", "solitude", "alone", "silence", "serene", "slow", "unplug", "switch off", "disconnect"],
  romantic: ["romantic", "romance", "honeymoon", "anniversary", "couple", "couples", "intimate", "us", "my wife", "my husband", "my partner", "proposal"],
  adventurous: ["adventure", "adventurous", "active", "hike", "hiking", "trek", "climb", "wild", "remote", "explore", "rugged", "off the beaten"],
  restorative: ["rest", "restore", "restorative", "recharge", "reset", "heal", "wellness", "spa", "burnt out", "burned out", "exhausted", "tired", "recover", "slow down", "ayurveda", "detox"],
  design: ["design", "designed", "aesthetic", "architecture", "beautiful", "style", "stylish", "craft", "elegant", "tasteful", "minimal"],
  cultural: ["culture", "cultural", "history", "historic", "art", "temple", "museum", "local", "tradition", "authentic", "craft", "food", "cuisine"],
  wild: ["wild", "wilderness", "nature", "dramatic", "elemental", "raw", "untouched", "remote", "isolated", "vast", "epic"],
  celebratory: ["celebrate", "celebration", "birthday", "milestone", "big", "special occasion", "party", "group", "friends"],
};

const TERRAIN_WORDS: Record<Terrain, string[]> = {
  coastal: ["coast", "coastal", "sea", "ocean", "beach", "shore", "seaside", "waterfront"],
  island: ["island", "islands", "archipelago"],
  mountain: ["mountain", "mountains", "alps", "peak", "peaks", "valley", "altitude", "highlands"],
  desert: ["desert", "dunes", "sand", "arid"],
  forest: ["forest", "jungle", "woods", "green", "trees", "tea", "rainforest", "lush"],
  city: ["city", "cities", "urban", "town", "streets"],
};

const SEASON_WORDS: Record<Season, string[]> = {
  spring: ["spring", "march", "april", "may", "blossom", "cherry"],
  summer: ["summer", "june", "july", "august", "warm", "hot", "sun", "sunny"],
  autumn: ["autumn", "fall", "september", "october", "november", "foliage"],
  winter: ["winter", "december", "january", "february", "snow", "cold", "cosy", "cozy"],
};

export interface Signals {
  moods: Mood[];
  terrains: Terrain[];
  season: Season | null;
}

function matchAny(text: string, words: string[]): boolean {
  return words.some((w) => text.includes(w));
}

export function parseSignals(input: string): Signals {
  const text = ` ${input.toLowerCase()} `;
  const moods = (Object.keys(MOOD_WORDS) as Mood[]).filter((m) =>
    matchAny(text, MOOD_WORDS[m]),
  );
  const terrains = (Object.keys(TERRAIN_WORDS) as Terrain[]).filter((t) =>
    matchAny(text, TERRAIN_WORDS[t]),
  );
  const season =
    (Object.keys(SEASON_WORDS) as Season[]).find((s) =>
      matchAny(text, SEASON_WORDS[s]),
    ) ?? null;
  return { moods, terrains, season };
}

export function scoreDestination(d: Destination, s: Signals): number {
  let score = 0;
  for (const m of s.moods) if (d.moods.includes(m)) score += 3;
  for (const t of s.terrains) if (d.terrains.includes(t)) score += 2;
  if (s.season && d.seasons.includes(s.season)) score += 1;
  return score;
}

/** Pick the best-matching destination; deterministic tie-break by list order. */
export function pickDestination(input: string): {
  destination: Destination;
  signals: Signals;
} {
  const signals = parseSignals(input);
  let best = DESTINATIONS[0];
  let bestScore = -1;
  for (const d of DESTINATIONS) {
    const score = scoreDestination(d, signals);
    if (score > bestScore) {
      best = d;
      bestScore = score;
    }
  }
  return { destination: best, signals };
}

function seasonLabel(season: Season | null, d: Destination): string {
  const s = season && d.seasons.includes(season) ? season : d.seasons[0];
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function composeOpening(input: string, d: Destination, s: Signals): string {
  const cleaned = input.trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
  // Quote the guest's own words back — always grammatical, and it signals listening.
  const quote =
    cleaned.length > 0 && cleaned.length <= 140
      ? `“${capitalize(cleaned)}.” `
      : "We read your note closely. ";
  const moodPhrase =
    s.moods.length > 0
      ? `We hear ${s.moods.slice(0, 2).join(" and ")} in that`
      : "We hear a clear intent in that";
  return `${quote}${moodPhrase} — so we'd send you to ${d.name}.`;
}

function capitalize(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Compose a full Journey from a destination — used by the deterministic path. */
export function composeJourney(input: string): Journey {
  const { destination: d, signals } = pickDestination(input);
  return {
    title: d.name,
    subtitle: d.essence,
    destination: d.name,
    region: `${d.region}, ${d.country}`,
    season: seasonLabel(signals.season, d),
    opening: composeOpening(input, d, signals),
    narrative: d.narrative,
    moments: d.moments,
    stay: d.stay,
    pace: d.pace,
    bestFor: d.bestFor,
    closing:
      "When you're ready, your SEVN designer will turn this sketch into a journey down to the hour — and the parts that can't be planned.",
    source: "curated",
  };
}
