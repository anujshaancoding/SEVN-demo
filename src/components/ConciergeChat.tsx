"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, Journey } from "@/lib/types";
import { JourneyCard } from "./JourneyCard";

const PROMPTS = [
  "Somewhere quiet and coastal to switch off in October",
  "A design-led honeymoon, slow and romantic",
  "I'm burnt out and need to feel human again",
  "Something wild and dramatic, just the two of us",
];

let idSeq = 0;
const nextId = () => `m${idSeq++}`;

const WELCOME =
  "Tell me the feeling you're after — not the destination. I'll curate the journey from there.";

export function ConciergeChat({
  seed,
  autoSend = false,
  showPrompts = true,
}: {
  /** Pre-fill (and optionally auto-send) an opening message — e.g. from a journey card. */
  seed?: string;
  autoSend?: boolean;
  showPrompts?: boolean;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextId(), role: "concierge", text: WELCOME },
  ]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = messages.some((m) => m.role === "guest");

  const send = useCallback(
    async (text: string) => {
      const value = text.trim();
      if (!value) return;
      setDraft("");
      setBusy(true);
      setMessages((m) => [...m, { id: nextId(), role: "guest", text: value }]);

      try {
        const res = await fetch("/api/curate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input: value }),
        });
        const data = await res.json();
        if (data?.journey) {
          const journey = data.journey as Journey;
          setMessages((m) => [
            ...m,
            { id: nextId(), role: "concierge", text: journey.opening },
            { id: nextId(), role: "concierge", journey },
          ]);
        } else {
          throw new Error(data?.error ?? "no journey");
        }
      } catch {
        setMessages((m) => [
          ...m,
          {
            id: nextId(),
            role: "concierge",
            text: "Something interrupted me there. Try describing the feeling once more?",
          },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [],
  );

  function speakWithDesigner() {
    setMessages((m) => [
      ...m,
      {
        id: nextId(),
        role: "concierge",
        text: "Wonderful — I'll have one of our designers reach out personally to shape this with you. What's the best email or WhatsApp number to use?",
      },
    ]);
    inputRef.current?.focus();
  }

  // Seed the conversation from a query/param once on mount.
  const seededRef = useRef(false);
  useEffect(() => {
    if (!seed || seededRef.current) return;
    seededRef.current = true;
    if (autoSend) send(seed);
    else {
      setDraft(seed);
      inputRef.current?.focus();
    }
  }, [seed, autoSend, send]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/60 shadow-[0_40px_120px_-60px_rgba(0,0,0,1)] backdrop-blur">
      {/* WhatsApp-style identity row */}
      <header className="flex items-center gap-3 border-b border-ink-line bg-ink-soft/80 px-5 py-3.5">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold to-gold-soft font-display text-lg font-semibold text-ink">
          S
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ivory">SEVN Concierge</p>
          <p className="flex items-center gap-1.5 text-[11px] text-ivory-dim">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            online · replies in moments
          </p>
        </div>
        <span className="ml-auto rounded-full border border-ink-line px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory-dim">
          via WhatsApp
        </span>
      </header>

      {/* messages */}
      <div
        ref={scrollRef}
        className="thin-scroll min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
      >
        {messages.map((m) =>
          m.journey ? (
            <div key={m.id} className="pb-1">
              <JourneyCard journey={m.journey} onSpeak={speakWithDesigner} />
            </div>
          ) : (
            <Bubble key={m.id} role={m.role}>
              {m.text}
            </Bubble>
          ),
        )}
        {busy && <Typing />}

        {showPrompts && !started && !busy && (
          <div className="space-y-2 pt-2">
            <p className="px-1 text-[11px] uppercase tracking-[0.2em] text-ivory-dim">
              Try
            </p>
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-ink-line bg-ink/40 px-3.5 py-2 text-left text-[13px] text-ivory-dim transition hover:border-gold-soft hover:text-gold"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!busy) send(draft);
        }}
        className="flex items-center gap-2 border-t border-ink-line bg-ink-soft/80 px-3 py-3"
      >
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Describe the feeling you're after…"
          aria-label="Describe the feeling you're after"
          className="min-w-0 flex-1 rounded-full border border-ink-line bg-ink/60 px-4 py-2.5 text-sm text-ivory outline-none placeholder:text-ivory-dim/70 focus:border-gold-soft"
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          aria-label="Send"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-ink transition enabled:hover:bg-[#d8bd82] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3.4 20.4 21 12 3.4 3.6 3 10l12 2-12 2 .4 6.4Z" fill="currentColor" />
          </svg>
        </button>
      </form>
    </div>
  );
}

function Bubble({
  role,
  children,
}: {
  role: ChatMessage["role"];
  children: React.ReactNode;
}) {
  const guest = role === "guest";
  return (
    <div className={`flex ${guest ? "justify-end" : "justify-start"}`}>
      <div
        className={`animate-rise max-w-[82%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-relaxed ${
          guest
            ? "rounded-br-md bg-gold/15 text-ivory"
            : "rounded-bl-md border border-ink-line bg-ink/50 text-ivory"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-ink-line bg-ink/50 px-4 py-3">
        <span className="dot h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="dot h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="dot h-1.5 w-1.5 rounded-full bg-gold" />
      </div>
    </div>
  );
}
