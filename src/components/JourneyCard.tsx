"use client";

import { useState } from "react";
import type { Journey } from "@/lib/types";

export function JourneyCard({
  journey,
  onSpeak,
}: {
  journey: Journey;
  onSpeak?: () => void;
}) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="animate-rise overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/80 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur">
      {/* header */}
      <header className="relative border-b border-ink-line px-6 py-7 sm:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(90% 120% at 0% 0%, rgba(200,169,106,0.10), transparent 55%)",
          }}
        />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">A SEVN Journey · {journey.season}</p>
            <h3 className="font-display text-4xl font-medium leading-none tracking-tight text-ivory sm:text-5xl">
              {journey.title}
            </h3>
            <p className="mt-2 text-sm text-ivory-dim">{journey.region}</p>
          </div>
          <SourceBadge source={journey.source} />
        </div>
        <p className="relative mt-5 max-w-prose font-display text-xl italic leading-snug text-gold">
          {journey.subtitle}
        </p>
      </header>

      <div className="space-y-7 px-6 py-7 sm:px-8">
        {/* opening + narrative */}
        <div className="space-y-4">
          <p className="text-[15px] leading-relaxed text-ivory">{journey.opening}</p>
          <p className="text-[15px] leading-relaxed text-ivory-dim">
            {journey.narrative}
          </p>
        </div>

        <div className="rule text-[0.6rem] tracking-[0.3em]">SIGNATURE MOMENTS</div>

        {/* moments */}
        <ol className="space-y-5">
          {journey.moments.map((m, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-0.5 font-display text-2xl leading-none text-gold-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4 className="font-display text-xl leading-tight text-ivory">
                  {m.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-ivory-dim">
                  {m.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* stay + pace */}
        <div className="grid gap-px overflow-hidden rounded-xl border border-ink-line bg-ink-line sm:grid-cols-2">
          <Detail label="Where you stay" title={journey.stay.descriptor}>
            {journey.stay.detail}
          </Detail>
          <Detail label="The pace" title={journey.pace}>
            {`Best for ${lower(journey.bestFor)}`}
          </Detail>
        </div>

        {/* closing */}
        <p className="border-t border-ink-line pt-5 text-sm italic leading-relaxed text-ivory-dim">
          {journey.closing}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onSpeak}
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-[#d8bd82]"
          >
            Speak with a designer
          </button>
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-pressed={saved}
            className={`rounded-full border px-5 py-2.5 text-sm transition ${
              saved
                ? "border-gold-soft bg-gold/10 text-gold"
                : "border-ink-line text-ivory hover:border-gold-soft hover:text-gold"
            }`}
          >
            {saved ? "Saved to your journeys ✓" : "Save this journey"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Detail({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-ink-soft px-5 py-4">
      <p className="eyebrow mb-2 text-[0.6rem]">{label}</p>
      <p className="font-display text-lg leading-snug text-ivory">{title}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-ivory-dim">{children}</p>
    </div>
  );
}

function SourceBadge({ source }: { source: Journey["source"] }) {
  const ai = source === "ai";
  return (
    <span
      title={
        ai
          ? "Written live by Llama 3.3 via Groq, grounded in SEVN's curated atlas"
          : "Composed by the deterministic curation core (no API key set)"
      }
      className="shrink-0 rounded-full border border-ink-line px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-ivory-dim"
    >
      {ai ? "AI-composed" : "Curated core"}
    </span>
  );
}

function lower(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1).replace(/\.$/, "");
}
