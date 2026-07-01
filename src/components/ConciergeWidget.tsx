"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { ConciergeChat } from "./ConciergeChat";

/**
 * Site-wide embedded concierge. A floating WhatsApp-style bubble that opens an
 * in-page chat panel on any route — the "internal AI tool, embedded" pattern.
 * Hidden on /plan, where the concierge is already the whole page.
 */
export function ConciergeWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/plan")) return null;

  return (
    <>
      {/* panel */}
      {open && (
        <div className="animate-rise fixed inset-x-3 bottom-24 z-50 mx-auto flex h-[70vh] max-h-[560px] max-w-[400px] flex-col sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[380px]">
          <ConciergeChat />
        </div>
      )}

      {/* launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close concierge" : "Chat with the SEVN concierge"}
        aria-expanded={open}
        className="fixed right-5 bottom-6 z-50 flex items-center gap-2.5 rounded-full border border-gold-soft/40 bg-gold px-4 py-3 text-ink shadow-[0_20px_50px_-15px_rgba(200,169,106,0.6)] transition hover:bg-[#d8bd82]"
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 5h16v11H8l-4 4V5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-medium">Concierge</span>
          </>
        )}
      </button>
    </>
  );
}
