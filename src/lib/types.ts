export type Mood =
  | "quiet"
  | "romantic"
  | "adventurous"
  | "restorative"
  | "design"
  | "cultural"
  | "wild"
  | "celebratory";

export type Terrain =
  | "coastal"
  | "island"
  | "mountain"
  | "desert"
  | "forest"
  | "city";

export type Season = "spring" | "summer" | "autumn" | "winter";

export interface Moment {
  title: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  country: string;
  moods: Mood[];
  terrains: Terrain[];
  seasons: Season[];
  essence: string; // one evocative line
  narrative: string; // 2–3 sentence editorial intro
  moments: Moment[]; // signature, design-led experiences
  stay: { name: string; descriptor: string; detail: string };
  pace: string; // e.g. "Unhurried — three bases in ten days"
  bestFor: string;
}

/** The structured artifact the concierge returns. */
export interface Journey {
  title: string;
  subtitle: string;
  destination: string;
  region: string;
  season: string;
  opening: string; // personalised, references the guest's words
  narrative: string;
  moments: Moment[];
  stay: { name: string; descriptor: string; detail: string };
  pace: string;
  bestFor: string;
  closing: string;
  /** how this journey was composed — surfaced as a small badge */
  source: "ai" | "curated";
}

export interface ChatMessage {
  id: string;
  role: "guest" | "concierge";
  text?: string;
  journey?: Journey;
}
