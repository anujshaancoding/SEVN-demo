"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/journeys", label: "Journeys" },
  { href: "/plan", label: "Plan your visit" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/70 bg-ink/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl font-semibold tracking-[0.3em] text-ivory">
            SEVN
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.25em] text-ivory-dim sm:inline">
            World of SEVN
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 text-[13px] sm:flex">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`transition ${active ? "text-gold" : "text-ivory-dim hover:text-ivory"}`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/plan"
            className="rounded-full border border-ink-line px-3.5 py-1.5 text-ivory transition hover:border-gold-soft hover:text-gold"
          >
            Enquire
          </Link>
        </nav>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink-line text-ivory sm:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="border-t border-ink-line bg-ink/95 px-5 py-3 sm:hidden">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block py-2.5 text-sm ${active ? "text-gold" : "text-ivory-dim"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
