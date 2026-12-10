"use client";

import * as React from "react";
import { FadeIn } from "./fade-in";
import { IMAGES } from "./images";

export function Gallery() {
  const items = IMAGES.gallery;
  return (
    <section id="gallery" className="relative py-24 md:py-36">
      <div className="container-soft">
        <FadeIn className="max-w-2xl">
          <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
            From past events
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[var(--charcoal)]">
            A few evenings we&apos;ve held.
          </h2>
          <p className="mt-5 font-sans text-base md:text-lg text-[var(--charcoal)]/70 leading-relaxed">
            Real moments from weddings, birthdays and dinners we&apos;ve planned.
            Just to give you a sense of how things feel.
          </p>
        </FadeIn>

        {/* Masonry-ish grid using column layout */}
        <FadeIn delay={120} className="mt-12 md:mt-16">
          <div className="columns-2 md:columns-3 gap-4 md:gap-5 [column-fill:_balance]">
            {items.map((g, i) => (
              <figure
                key={i}
                className="kenburns-hover-wrap group relative mb-4 md:mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-[var(--border)]/70 bg-[var(--cream)]"
              >
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  className="kenburns-img w-full h-auto object-cover"
                />
                <figcaption
                  className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(58,53,48,0) 0%, rgba(58,53,48,0.55) 100%)",
                  }}
                >
                  <span className="font-serif text-lg text-[var(--paper)]">
                    {g.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
