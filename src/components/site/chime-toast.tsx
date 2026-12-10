"use client";

import * as React from "react";
import { Volume2, X } from "lucide-react";

const STORAGE_KEY = "achyu.chime.choice"; // "yes" | "no"

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const now = ctx.currentTime;
    // A soft two-note chime (sine waves with a gentle decay envelope).
    const notes = [
      { freq: 660, start: 0, dur: 1.6, gain: 0.12 },
      { freq: 880, start: 0.18, dur: 1.8, gain: 0.08 },
    ];

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.9, now + 0.02);
    master.connect(ctx.destination);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = n.freq;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + n.start);
      g.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(g);
      g.connect(master);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.05);
    });

    // Close context after the chime finishes to free resources.
    window.setTimeout(() => {
      ctx.close().catch(() => undefined);
    }, 2600);
  } catch {
    // Audio not available — fail silently.
  }
}

export function ChimeOnboarding() {
  const [show, setShow] = React.useState(false);
  const [choice, setChoice] = React.useState<"yes" | "no" | null>(null);
  const chimePlayedRef = React.useRef(false);

  // Initial load: decide whether to show the banner.
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "yes" || saved === "no") {
        setChoice(saved);
        setShow(false);
        return;
      }
    } catch {
      // localStorage unavailable — fall through to show banner.
    }
    // Small delay so the banner eases in after first paint.
    const t = window.setTimeout(() => setShow(true), 1400);
    return () => window.clearTimeout(t);
  }, []);

  const persist = (value: "yes" | "no") => {
    setChoice(value);
    setShow(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
  };

  // Listen for first scroll to play the chime (only if user opted in).
  React.useEffect(() => {
    if (choice !== "yes") return;

    const onFirstScroll = () => {
      if (chimePlayedRef.current) return;
      chimePlayedRef.current = true;
      playChime();
      window.removeEventListener("scroll", onFirstScroll, true);
      window.removeEventListener("wheel", onFirstScroll, true);
      window.removeEventListener("touchmove", onFirstScroll, true);
    };

    window.addEventListener("scroll", onFirstScroll, { passive: true, capture: true });
    window.addEventListener("wheel", onFirstScroll, { passive: true, capture: true });
    window.addEventListener("touchmove", onFirstScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onFirstScroll, true);
      window.removeEventListener("wheel", onFirstScroll, true);
      window.removeEventListener("touchmove", onFirstScroll, true);
    };
  }, [choice]);

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Sound preference"
      className="fixed bottom-24 sm:bottom-5 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-md"
      style={{ transform: "translateX(-50%)" }}
    >
      <div className="animate-toast-in rounded-2xl bg-[var(--charcoal)] text-[var(--paper)] shadow-[0_20px_60px_-20px_rgba(58,53,48,0.55)] border border-[var(--paper)]/10 overflow-hidden">
        <div className="flex items-start gap-3 p-4 md:p-5">
          <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--terracotta)]/20 text-[var(--terracotta)] shrink-0">
            <Volume2 className="w-4 h-4" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-sans text-sm text-[var(--paper)] leading-snug">
              Sound on? A soft chime plays as you scroll.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => persist("yes")}
                className="inline-flex items-center rounded-full bg-[var(--terracotta)] px-4 py-1.5 text-xs font-medium text-[var(--paper)] hover:bg-[var(--terracotta-deep)] transition-colors"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => persist("no")}
                className="inline-flex items-center rounded-full border border-[var(--paper)]/25 px-4 py-1.5 text-xs font-medium text-[var(--paper)]/85 hover:bg-[var(--paper)]/10 transition-colors"
              >
                No thanks
              </button>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => persist("no")}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[var(--paper)]/70 hover:text-[var(--paper)] hover:bg-[var(--paper)]/10 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
