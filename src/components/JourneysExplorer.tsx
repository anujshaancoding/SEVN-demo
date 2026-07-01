"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DESTINATIONS } from "@/lib/destinations";
import type { Destination } from "@/lib/types";

export function JourneysExplorer() {
  const [active, setActive] = useState<Destination | null>(null);

  // Open the matching detail if the page was reached via /journeys#<id>.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const found = DESTINATIONS.find((d) => d.id === id);
    if (found) {
      setActive(found);
      document.getElementById(id)?.scrollIntoView({ block: "center" });
    }
  }, []);

  // Lock scroll + close on Escape while the slide-over is open.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((d) => (
          <article
            key={d.id}
            id={d.id}
            className="group flex scroll-mt-24 flex-col rounded-2xl border border-ink-line bg-ink-soft/50 p-6 transition hover:border-gold-soft/60 hover:bg-ink-soft/80"
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[0.6rem]">{d.country}</p>
              <span className="text-[11px] text-ivory-dim">{d.pace.split("—")[0].trim()}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl leading-tight text-ivory">{d.name}</h3>
            <p className="text-[12px] text-ivory-dim">{d.region}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-dim">{d.essence}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {d.moods.slice(0, 3).map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-ink-line px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-ivory-dim"
                >
                  {m}
                </span>
              ))}
            </div>

            <button
              onClick={() => setActive(d)}
              className="mt-5 text-left text-[13px] text-gold-soft transition group-hover:text-gold"
            >
              View the journey →
            </button>
          </article>
        ))}
      </div>

      {active && <Detail destination={active} onClose={() => setActive(null)} />}
    </>
  );
}

function Detail({
  destination: d,
  onClose,
}: {
  destination: Destination;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* scrim */}
      <button
        aria-label="Close"
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* panel */}
      <div className="animate-slide-in thin-scroll relative h-full w-full max-w-xl overflow-y-auto border-l border-ink-line bg-ink shadow-[0_0_120px_-20px_rgba(0,0,0,1)]">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-line bg-ink/90 px-6 py-4 backdrop-blur sm:px-8">
          <p className="eyebrow text-[0.6rem]">A SEVN Journey · {d.country}</p>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-line text-ivory transition hover:border-gold-soft hover:text-gold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </header>

        <div className="px-6 py-8 sm:px-8">
          <h2 className="font-display text-4xl font-medium leading-none tracking-tight text-ivory sm:text-5xl">
            {d.name}
          </h2>
          <p className="mt-2 text-sm text-ivory-dim">{d.region}, {d.country}</p>
          <p className="mt-5 max-w-prose font-display text-xl italic leading-snug text-gold">
            {d.essence}
          </p>

          <p className="mt-6 text-[15px] leading-relaxed text-ivory-dim">{d.narrative}</p>

          <div className="rule mt-9 text-[0.6rem] tracking-[0.3em]">SIGNATURE MOMENTS</div>
          <ol className="mt-6 space-y-5">
            {d.moments.map((m, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-0.5 font-display text-2xl leading-none text-gold-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-display text-xl leading-tight text-ivory">{m.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ivory-dim">{m.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-ink-line bg-ink-line sm:grid-cols-2">
            <div className="bg-ink-soft px-5 py-4">
              <p className="eyebrow mb-2 text-[0.6rem]">Where you stay</p>
              <p className="font-display text-lg leading-snug text-ivory">{d.stay.descriptor}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ivory-dim">{d.stay.detail}</p>
            </div>
            <div className="bg-ink-soft px-5 py-4">
              <p className="eyebrow mb-2 text-[0.6rem]">The pace</p>
              <p className="font-display text-lg leading-snug text-ivory">{d.pace}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ivory-dim">
                Best for {lower(d.bestFor)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/plan?seed=${encodeURIComponent(seedFor(d))}`}
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-[#d8bd82]"
            >
              Design a journey here
            </Link>
            <button
              onClick={onClose}
              className="rounded-full border border-ink-line px-5 py-2.5 text-sm text-ivory transition hover:border-gold-soft hover:text-gold"
            >
              Back to the atlas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Build a natural-language seed so the concierge composes for this place. */
function seedFor(d: Destination): string {
  return `Something ${d.moods.slice(0, 2).join(" and ")} — like ${d.name}.`;
}

function lower(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1).replace(/\.$/, "");
}
