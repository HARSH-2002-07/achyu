"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { IMAGES } from "@/components/site/images";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    key: "safari",
    label: "Safari",
    word: "wild safaris.",
    line: "Tiger safaris in Ranthambore National Park, with Gypsy & Canter bookings handled for you.",
    image: IMAGES.heroSlides.safari,
    alt: "A tiger walking towards a safari jeep in a dry forest",
  },
  {
    key: "stays",
    label: "Stays",
    word: "jungle stays.",
    line: "Hotels and rooms near the park, from simple and clean to resorts by the gate.",
    image: IMAGES.heroSlides.stays,
    alt: "A resort swimming pool surrounded by green trees",
  },
  {
    key: "events",
    label: "Celebrations",
    word: "celebrations.",
    line: "Weddings, birthdays, parties and work events — planned with care.",
    image: IMAGES.heroSlides.events,
    alt: "A couple performing a wedding ritual under a floral canopy",
  },
  {
    key: "shoots",
    label: "Photo shoots",
    word: "wedding shoots.",
    line: "Wedding and wildlife photography among Ranthambore's forts, lakes and forests.",
    image: IMAGES.heroSlides.shoots,
    alt: "A couple in traditional Indian wedding attire",
  },
] as const;

const DURATION = 6500;

export function GroupHero() {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [cycle, setCycle] = React.useState(0); // restarts the progress bar animation

  React.useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => {
      setActive((a) => (a + 1) % SLIDES.length);
      setCycle((c) => c + 1);
    }, DURATION);
    return () => window.clearTimeout(t);
  }, [active, paused, cycle]);

  const go = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const slide = SLIDES[active];

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[var(--charcoal)] text-[var(--paper)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {SLIDES.map((s, i) => (
        <div
          key={s.key}
          aria-hidden={i !== active}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
            i === active ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={s.image}
            alt={s.alt}
            fetchPriority={i === 0 ? "high" : undefined}
            loading={i === 0 ? undefined : "lazy"}
            className={cn(
              "h-full w-full object-cover motion-safe:transition-transform motion-safe:ease-out",
              i === active ? "scale-110 motion-safe:duration-[9000ms]" : "scale-100 duration-0"
            )}
          />
        </div>
      ))}

      {/* Shading for legibility */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,18,16,0.55) 0%, rgba(20,18,16,0.05) 30%, rgba(20,18,16,0.25) 55%, rgba(20,18,16,0.88) 100%)",
        }}
      />

      <div className="relative z-10 container-soft h-full flex flex-col justify-end pb-8 md:pb-10">
        <Image
          src="/brand/logo-mark.png"
          alt="Achyu"
          width={894}
          height={460}
          priority
          className="mb-6 self-start h-14 md:h-20 w-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] fade-up-init fade-up-in"
          style={{ animationDelay: "0ms" }}
        />
        <p
          className="font-sans text-[11px] md:text-xs uppercase tracking-[0.42em] text-[var(--paper)]/75 fade-up-init fade-up-in"
          style={{ animationDelay: "100ms" }}
        >
          The Achyu Group · {CONTACT.addressShort}
        </p>

        <h1
          className="mt-5 font-serif font-medium leading-[0.95] tracking-tight text-[var(--paper)] fade-up-init fade-up-in"
          style={{ animationDelay: "220ms" }}
        >
          <span className="block text-[4.5rem] sm:text-8xl lg:text-[9.5rem]">Achyu</span>
          <span className="mt-2 flex flex-wrap items-baseline gap-x-4 text-3xl sm:text-5xl lg:text-6xl">
            <span className="text-[var(--paper)]/70">for</span>
            <span className="relative inline-grid">
              {SLIDES.map((s, i) => (
                <span
                  key={s.key}
                  aria-hidden={i !== active}
                  className={cn(
                    "col-start-1 row-start-1 italic text-[var(--sand)] transition-all duration-700",
                    i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  )}
                >
                  {s.word}
                </span>
              ))}
            </span>
          </span>
        </h1>

        <div
          className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6 fade-up-init fade-up-in"
          style={{ animationDelay: "380ms" }}
        >
          <p key={slide.key} className="max-w-lg font-sans text-base md:text-lg text-[var(--paper)]/85 leading-relaxed animate-[fadeIn_700ms_ease]">
            {slide.line}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-[var(--terracotta)] px-7 py-3.5 text-sm md:text-base font-medium text-[var(--paper)] shadow-[0_14px_40px_-12px_rgba(201,123,92,0.8)] hover:bg-[var(--terracotta-deep)] transition-colors"
            >
              Book a safari
            </a>
            <a
              href="#consult"
              className="inline-flex items-center justify-center rounded-full border border-[var(--paper)]/40 bg-[var(--paper)]/10 backdrop-blur-sm px-7 py-3.5 text-sm md:text-base font-medium text-[var(--paper)] hover:bg-[var(--paper)]/20 transition-colors"
            >
              Plan an event
            </a>
          </div>
        </div>

        {/* Division indicators */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 border-t border-[var(--paper)]/20 pt-5" role="tablist" aria-label="What Achyu does">
          {SLIDES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => go(i)}
              className="group text-left"
            >
              <span className="block h-px w-full bg-[var(--paper)]/20 overflow-hidden">
                <span
                  key={i === active ? `on-${cycle}` : "off"}
                  className={cn(
                    "block h-full bg-[var(--paper)] origin-left",
                    i === active ? (paused ? "w-full" : "hero-progress") : "w-0"
                  )}
                  style={i === active && !paused ? { animationDuration: `${DURATION}ms` } : undefined}
                />
              </span>
              <span className="mt-3 flex items-baseline gap-2">
                <span className="font-sans text-[10px] tracking-[0.2em] text-[var(--paper)]/50">
                  0{i + 1}
                </span>
                <span
                  className={cn(
                    "font-sans text-sm transition-colors",
                    i === active ? "text-[var(--paper)]" : "text-[var(--paper)]/55 group-hover:text-[var(--paper)]/85"
                  )}
                >
                  {s.label}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <a
        href="#worlds"
        aria-label="Scroll to our businesses"
        className="absolute right-5 md:right-8 top-1/2 z-10 hidden md:flex flex-col items-center gap-3 text-[var(--paper)]/60 hover:text-[var(--paper)]"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.35em] [writing-mode:vertical-rl]">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
