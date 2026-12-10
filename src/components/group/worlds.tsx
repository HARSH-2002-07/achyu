"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import { IMAGES } from "@/components/site/images";
import { cn } from "@/lib/utils";

const WORLDS = [
  {
    key: "ranthambore",
    n: "01",
    name: "Ranthambore",
    title: "Achyu Ranthambore",
    body: "Tiger safaris, hotel stays, Gypsy & Canter bookings, wildlife photography and wedding shoots.",
    tags: ["Safari", "Hotels", "Gypsy & Canter", "Photography"],
    href: "#ranthambore",
    cta: "Explore Ranthambore",
    image: IMAGES.ranthambore.tigerRoad,
  },
  {
    key: "events",
    n: "02",
    name: "Events",
    title: "Achyu Events",
    body: "Weddings, birthdays, parties and work events — planned the way we'd want our own.",
    tags: ["Weddings", "Birthdays", "Parties", "Corporate"],
    href: "#events",
    cta: "Explore Events",
    image: IMAGES.events.craft.weddings,
  },
];

export function Worlds() {
  const [active, setActive] = React.useState(0);

  return (
    <section id="worlds" className="relative py-24 md:py-32 bg-[var(--paper)]">
      <div className="container-soft">
        <FadeIn className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
              The Achyu Group
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[var(--charcoal)]">
              Two worlds.
              <br />
              <span className="italic text-[var(--terracotta-deep)]">One family.</span>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-base text-[var(--charcoal)]/70 leading-relaxed">
            Same people, same care — whether you&apos;re here for a tiger
            safari or a wedding.
          </p>
        </FadeIn>

        {/* Desktop: two panels; the hovered one widens and reveals its details */}
        <FadeIn delay={120} className="mt-14 hidden md:flex h-[36rem] gap-4">
          {WORLDS.map((w, i) => {
            const on = i === active;
            return (
              <a
                key={w.key}
                href={w.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
                  on ? "flex-[1.6]" : "flex-[1]"
                )}
              >
                <img
                  src={w.image}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms]",
                    on ? "scale-105" : "scale-100"
                  )}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{
                    background: on
                      ? "linear-gradient(180deg, rgba(20,18,16,0.05) 25%, rgba(20,18,16,0.85) 100%)"
                      : "linear-gradient(180deg, rgba(20,18,16,0.3) 0%, rgba(20,18,16,0.8) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10">
                  <span className="font-sans text-[11px] tracking-[0.3em] text-[var(--paper)]/65">{w.n}</span>
                  <h3 className="mt-2 font-serif text-4xl lg:text-5xl text-[var(--paper)]">{w.title}</h3>
                  <p className="mt-3 max-w-md font-sans text-base text-[var(--paper)]/85 leading-relaxed">
                    {w.body}
                  </p>
                  <div
                    className={cn(
                      "grid transition-all duration-500",
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {w.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[var(--paper)]/30 bg-[var(--paper)]/10 backdrop-blur-sm px-3 py-1 font-sans text-xs text-[var(--paper)]/90"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium text-[var(--sand)]">
                    {w.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            );
          })}
        </FadeIn>

        {/* Mobile: stacked cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:hidden">
          {WORLDS.map((w, i) => (
            <FadeIn key={w.key} delay={i * 60}>
              <a href={w.href} className="relative block overflow-hidden rounded-3xl aspect-[4/3]">
                <img src={w.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(20,18,16,0.05) 30%, rgba(20,18,16,0.85) 100%)" }}
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-sans text-[11px] tracking-[0.3em] text-[var(--paper)]/65">
                    {w.n}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[var(--paper)]">{w.title}</h3>
                  <p className="mt-1 font-sans text-sm text-[var(--paper)]/85 leading-relaxed">{w.body}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
