import type { Metadata } from "next";
import { JourneysExplorer } from "@/components/JourneysExplorer";

export const metadata: Metadata = {
  title: "Journeys — SEVN",
  description:
    "SEVN's curated atlas — eight design-led destinations, each matched to a feeling. Open any journey to read its signature moments.",
};

export default function JourneysPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <header className="max-w-2xl">
        <p className="eyebrow mb-4">The curated atlas</p>
        <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
          Eight journeys, each built around a feeling.
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-ivory-dim">
          This is where SEVN starts, not ends. Open any journey to read how it
          feels on the ground — then ask the concierge to shape one around you.
        </p>
      </header>

      <div className="mt-12">
        <JourneysExplorer />
      </div>
    </div>
  );
}
