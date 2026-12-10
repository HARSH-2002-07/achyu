"use client";

import * as React from "react";

import { IMAGES } from "./images";

export function Hero() {
  const scrollToConsult = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector("#consult");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToCraft = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector("#craft");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[var(--paper)]"
    >
      {/* faint paper texture glow */}
      <div
        className="absolute inset-0 -z-10 opacity-70 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 80% at 85% 15%, rgba(201,123,92,0.08), transparent 55%), radial-gradient(120% 80% at 10% 90%, rgba(168,181,160,0.12), transparent 55%)",
        }}
      />

      <div className="container-soft min-h-[100svh] flex items-center pt-28 pb-16 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center w-full">
          {/* Text column */}
          <div className="md:col-span-6 lg:col-span-6 order-2 md:order-1">
            <p
              className="font-sans text-[11px] md:text-xs uppercase tracking-[0.42em] text-[var(--sage-deep)] mb-6 fade-up-init fade-up-in"
              style={{ animationDelay: "80ms" }}
            >
              A small event studio
            </p>

            <h1
              className="font-serif font-medium text-[var(--charcoal)] leading-[1.02] tracking-tight fade-up-init fade-up-in text-[2.75rem] sm:text-6xl lg:text-[4.75rem]"
              style={{ animationDelay: "200ms" }}
            >
              The Achyu
              <br />
              <span className="italic text-[var(--terracotta-deep)]">Event Planner</span>
            </h1>

            <p
              className="mt-7 max-w-md font-sans text-base md:text-lg text-[var(--charcoal)]/80 leading-relaxed fade-up-init fade-up-in"
              style={{ animationDelay: "360ms" }}
            >
              Weddings, birthdays, and the parties in between —
              planned so they feel like you. Unhurried, warm, and a little personal.
            </p>

            {/* thin rule + occasion chips */}
            <div
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 fade-up-init fade-up-in"
              style={{ animationDelay: "460ms" }}
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[var(--charcoal)]/55">
                Weddings
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--terracotta)]/50" />
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[var(--charcoal)]/55">
                Birthdays
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--terracotta)]/50" />
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[var(--charcoal)]/55">
                Parties
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--terracotta)]/50" />
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[var(--charcoal)]/55">
                Work events
              </span>
            </div>

            <div
              className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4 fade-up-init fade-up-in"
              style={{ animationDelay: "580ms" }}
            >
              <a
                href="#consult"
                onClick={scrollToConsult}
                className="inline-flex items-center justify-center rounded-full bg-[var(--terracotta)] px-8 py-3.5 text-sm md:text-base font-medium text-[var(--paper)] shadow-[0_14px_40px_-12px_rgba(201,123,92,0.7)] hover:bg-[var(--terracotta-deep)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Say hello
              </a>
              <a
                href="#craft"
                onClick={scrollToCraft}
                className="inline-flex items-center justify-center rounded-full border border-[var(--charcoal)]/25 px-8 py-3.5 text-sm md:text-base font-medium text-[var(--charcoal)] hover:bg-[var(--sand)]/50 transition-all duration-300"
              >
                See what we do
              </a>
            </div>
          </div>

          {/* Image column */}
          <div className="md:col-span-6 lg:col-span-6 order-1 md:order-2 fade-up-init fade-up-in" style={{ animationDelay: "320ms" }}>
            <div className="relative">
              {/* offset accent block */}
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 w-full h-full rounded-[1.75rem] bg-[var(--sage)]/25 -z-10 hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--border)]/70 shadow-[0_30px_70px_-30px_rgba(58,53,48,0.4)] aspect-[4/5] sm:aspect-[5/5] md:aspect-[4/5]">
                <img
                  src={IMAGES.hero}
                  alt="Elegant wedding reception tablescape with candles, linen and soft natural light"
                  className="w-full h-full object-cover animate-breath"
                  fetchPriority="high"
                />
                {/* soft warm wash for cohesion */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(250,247,242,0.08) 0%, rgba(58,53,48,0.06) 100%)",
                  }}
                />
              </div>

              {/* small floating caption card */}
              <div className="absolute -bottom-5 left-5 sm:left-6 rounded-2xl bg-[var(--paper)]/95 backdrop-blur-sm border border-[var(--border)]/70 px-4 py-3 shadow-[0_14px_40px_-16px_rgba(58,53,48,0.35)]">
                <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--sage-deep)]">
                  Now booking
                </p>
                <p className="font-serif text-base text-[var(--charcoal)] leading-tight mt-0.5">
                  Spring &amp; summer 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
