import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanConcierge } from "@/components/PlanConcierge";

export const metadata: Metadata = {
  title: "Plan your visit — SEVN",
  description:
    "Describe the feeling you're after and SEVN's AI concierge composes an immersive, design-led journey — grounded in our curated atlas, written live.",
};

export default function PlanPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* editorial intro */}
        <div className="max-w-md">
          <p className="eyebrow mb-4">Plan your visit</p>
          <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-ivory sm:text-5xl">
            Describe the feeling.
            <br />
            Meet it as a journey.
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-ivory-dim">
            Tell the concierge how you want the trip to feel — quiet, wild,
            romantic, restorative. It composes a place, its signature moments,
            where you&apos;d stay, and the pace, in SEVN&apos;s voice.
          </p>

          <ul className="mt-9 space-y-4 border-t border-ink-line pt-7 text-sm text-ivory-dim">
            <Point title="Grounded, never invented">
              Every journey is built from SEVN&apos;s curated atlas — the concierge
              can&apos;t offer a place or stay we don&apos;t actually curate.
            </Point>
            <Point title="Always answers">
              A deterministic core composes a complete journey even if the AI or
              the network hiccups — it never breaks in front of a guest.
            </Point>
            <Point title="Built for WhatsApp">
              The same endpoint hangs off the WhatsApp Cloud API in production —
              this is the chat guests would actually message.
            </Point>
          </ul>
        </div>

        {/* the concierge */}
        <div>
          <Suspense
            fallback={
              <div className="h-[68vh] min-h-[520px] animate-pulse rounded-2xl border border-ink-line bg-ink-soft/40" />
            }
          >
            <PlanConcierge />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      <span>
        <span className="text-ivory">{title}.</span> {children}
      </span>
    </li>
  );
}
