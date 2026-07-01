import Link from "next/link";
import { DESTINATIONS } from "@/lib/destinations";

const FEATURED = ["paro-bhutan", "amalfi-italy", "faroe-islands"]
  .map((id) => DESTINATIONS.find((d) => d.id === id))
  .filter((d): d is (typeof DESTINATIONS)[number] => Boolean(d));

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* ── hero ─────────────────────────────────────────────── */}
      <section className="grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
        <div className="animate-fade max-w-xl">
          <p className="eyebrow mb-6">Experiential travel, curated by feeling</p>
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            Tell us the <span className="italic text-gold">feeling.</span>
            <br />
            We&apos;ll design the journey.
          </h1>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-ivory-dim">
            Most travel sites ask where and when. SEVN starts with how you want
            to feel — then composes an immersive, design-led journey around it,
            down to the parts that can&apos;t be planned.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/plan"
              className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition hover:bg-[#d8bd82]"
            >
              Plan your visit
            </Link>
            <Link
              href="/journeys"
              className="rounded-full border border-ink-line px-6 py-3 text-sm text-ivory transition hover:border-gold-soft hover:text-gold"
            >
              Explore journeys
            </Link>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ink-line pt-6">
            <Stat n="8" label="Curated destinations" />
            <Stat n="By feeling" label="Not by filter" />
            <Stat n="On WhatsApp" label="Where guests already are" />
          </dl>
        </div>

        {/* editorial hero panel */}
        <div className="animate-rise relative hidden overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/60 p-8 shadow-[0_40px_120px_-60px_rgba(0,0,0,1)] lg:block">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(90% 120% at 0% 0%, rgba(200,169,106,0.12), transparent 55%)",
            }}
          />
          <div className="relative">
            <p className="eyebrow mb-4">A SEVN Journey</p>
            <p className="font-display text-3xl italic leading-snug text-ivory">
              &ldquo;Somewhere quiet and coastal to switch off in October.&rdquo;
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ivory-dim">
              The concierge hears <span className="text-gold">quiet</span> and{" "}
              <span className="text-gold">coastal</span> in that — and composes a
              slow week on the Mani Peninsula: a restored stone tower over the bay,
              sea caves before the day-trippers, a long lunch with no menu.
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-ink-line pt-5 text-[12px] text-ivory-dim">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                Written live by the concierge — try it in the corner, or on{" "}
                <Link href="/plan" className="text-gold-soft hover:text-gold">
                  Plan your visit
                </Link>
                .
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ethos ────────────────────────────────────────────── */}
      <section className="border-t border-ink-line py-16">
        <p className="eyebrow mb-3">Why SEVN</p>
        <h2 className="max-w-2xl font-display text-3xl leading-tight text-ivory sm:text-4xl">
          Not a booking engine. A house that reads the feeling and answers it.
        </h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-3">
          <Pillar
            n="01"
            title="Curated by feeling"
            body="You describe a mood, not a checklist. We translate it into a place, a pace, and a set of moments that fit it."
          />
          <Pillar
            n="02"
            title="Design-led throughout"
            body="Every stay, table, and transfer is chosen for taste and detail. The journey should feel composed, never assembled."
          />
          <Pillar
            n="03"
            title="Quietly handled"
            body="A designer turns the sketch into an itinerary down to the hour — and the small things you'll never see us handle."
          />
        </div>
      </section>

      {/* ── featured journeys ────────────────────────────────── */}
      <section className="border-t border-ink-line py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">A glimpse of the atlas</p>
            <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
              Featured journeys
            </h2>
          </div>
          <Link
            href="/journeys"
            className="hidden shrink-0 text-sm text-ivory-dim transition hover:text-gold sm:inline"
          >
            See all eight →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((d) => (
            <Link
              key={d.id}
              href={`/journeys#${d.id}`}
              className="group flex flex-col rounded-2xl border border-ink-line bg-ink-soft/50 p-6 transition hover:border-gold-soft/60 hover:bg-ink-soft/80"
            >
              <p className="eyebrow text-[0.6rem]">{d.country}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-ivory">
                {d.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-dim">
                {d.essence}
              </p>
              <span className="mt-5 text-[13px] text-gold-soft transition group-hover:text-gold">
                View this journey →
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/journeys"
          className="mt-8 inline-block text-sm text-ivory-dim transition hover:text-gold sm:hidden"
        >
          See all eight →
        </Link>
      </section>

      {/* ── how it works ─────────────────────────────────────── */}
      <section className="border-t border-ink-line py-16">
        <p className="eyebrow mb-3">How it works</p>
        <h2 className="max-w-2xl font-display text-3xl leading-tight text-ivory sm:text-4xl">
          Three steps from a feeling to a journey.
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          <Step
            n="01"
            title="Describe the feeling"
            body="Tell the concierge how you want the trip to feel — quiet, wild, romantic, restorative. In plain words."
          />
          <Step
            n="02"
            title="Receive a journey"
            body="It composes a place, signature moments, where you'd stay, and the pace — in SEVN's voice, in moments."
          />
          <Step
            n="03"
            title="A designer makes it real"
            body="When it resonates, a SEVN designer turns the sketch into a booked, hour-by-hour itinerary."
          />
        </ol>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="border-t border-ink-line py-20">
        <div className="relative overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/60 px-8 py-14 text-center sm:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(80% 140% at 50% 0%, rgba(200,169,106,0.12), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-xl">
            <h2 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
              What should your next journey <span className="italic text-gold">feel</span> like?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ivory-dim">
              Ask the concierge. It answers the way a real one would — and there
              is no wrong way to begin.
            </p>
            <Link
              href="/plan"
              className="mt-9 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-[#d8bd82]"
            >
              Plan your visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-2xl leading-none text-ivory">{n}</dt>
      <dd className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-ivory-dim">
        {label}
      </dd>
    </div>
  );
}

function Pillar({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="bg-ink-soft px-7 py-8">
      <span className="font-display text-2xl text-gold-soft">{n}</span>
      <h3 className="mt-4 font-display text-xl text-ivory">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ivory-dim">{body}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <li className="border-t border-ink-line pt-5">
      <span className="font-display text-3xl text-gold-soft">{n}</span>
      <h3 className="mt-3 font-display text-xl text-ivory">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ivory-dim">{body}</p>
    </li>
  );
}
