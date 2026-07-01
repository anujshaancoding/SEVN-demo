import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <span className="font-display text-2xl font-semibold tracking-[0.3em] text-ivory">
              SEVN
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ivory-dim">
              New-age luxury experiential travel — immersive, design-led journeys
              curated by feeling, not by filter.
            </p>
          </div>
          <div className="flex gap-14 text-sm">
            <div className="space-y-3">
              <p className="eyebrow text-[0.6rem]">Explore</p>
              <Link href="/journeys" className="block text-ivory-dim transition hover:text-ivory">
                Journeys
              </Link>
              <Link href="/plan" className="block text-ivory-dim transition hover:text-ivory">
                Plan your visit
              </Link>
            </div>
            <div className="space-y-3">
              <p className="eyebrow text-[0.6rem]">Reach us</p>
              <a
                href="mailto:people@worldofsevn.com"
                className="block text-ivory-dim transition hover:text-ivory"
              >
                On email
              </a>
              <span className="block text-ivory-dim">On WhatsApp</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-ink-line pt-6 text-[12px] text-ivory-dim sm:flex-row sm:items-center">
          <span>
            SEVN Concierge — concept demo, built for a Founding Engineer application.
          </span>
          <span>React · Next.js · Groq (Llama 3.3) · deterministic core</span>
        </div>
      </div>
    </footer>
  );
}
