"use client";

import * as React from "react";
import { FadeIn } from "./fade-in";
import { IMAGES } from "./images";

interface Craft {
  key: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const CRAFTS: Craft[] = [
  {
    key: "weddings",
    title: "Weddings",
    description: "The day, the way you pictured it.",
    image: IMAGES.craft.weddings,
    alt: "Garden wedding ceremony bathed in natural light",
  },
  {
    key: "birthdays",
    title: "Birthdays",
    description: "Milestones worth making a fuss over.",
    image: IMAGES.craft.birthdays,
    alt: "Warm birthday celebration lit by candlelight and sparklers",
  },
  {
    key: "parties",
    title: "Parties & Anniversaries",
    description: "Dinners, reunions, the get-togethers people remember.",
    image: IMAGES.craft.parties,
    alt: "Elegant dinner party tablescape in soft natural light",
  },
  {
    key: "corporate",
    title: "Work & Corporate",
    description: "Off-sites and launches that don't feel like work.",
    image: IMAGES.craft.corporate,
    alt: "Warm corporate gathering with soft ambient lighting",
  },
];

export function Craft() {
  return (
    <section id="craft" className="relative py-24 md:py-36">
      <div className="container-soft">
        <FadeIn className="max-w-2xl">
          <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
            Our Craft
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[var(--charcoal)]">
            What we plan.
          </h2>
          <p className="mt-5 font-sans text-base md:text-lg text-[var(--charcoal)]/70 leading-relaxed">
            Weddings, birthdays, parties, work events — we keep things small on
            purpose, and we&apos;d rather do one thing well than ten things fine.
          </p>
        </FadeIn>

        <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
          {CRAFTS.map((c, i) => (
            <FadeIn key={c.key} delay={i * 90}>
              <article className="group kenburns-hover-wrap relative overflow-hidden rounded-2xl bg-[var(--cream)] border border-[var(--border)]/70">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    className="kenburns-img w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(58,53,48,0) 50%, rgba(58,53,48,0.35) 100%)",
                    }}
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-2xl md:text-3xl text-[var(--charcoal)]">
                    {c.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm md:text-base text-[var(--charcoal)]/70 italic">
                    {c.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.24em] text-[var(--terracotta-deep)]">
                    <span className="h-px w-6 bg-[var(--terracotta)]/60" />
                    Tell me more
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
