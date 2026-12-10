"use client";

import * as React from "react";
import { FadeIn } from "./fade-in";
import { IMAGES } from "./images";
import { MessageCircle, Pencil, Sparkles, PartyPopper } from "lucide-react";

interface Step {
  n: string;
  icon: React.ReactNode;
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    n: "01",
    icon: <MessageCircle className="w-5 h-5" />,
    title: "Say hello",
    body: "We start with a free call. You tell us what you're dreaming up — a wedding, a birthday, a work dinner — and we listen.",
  },
  {
    n: "02",
    icon: <Pencil className="w-5 h-5" />,
    title: "We plan it together",
    body: "We put together a plan: venue, vibe, florals, food, timing, budget. You see everything, you approve everything.",
  },
  {
    n: "03",
    icon: <Sparkles className="w-5 h-5" />,
    title: "We set it all up",
    body: "On the day, we're there early. Chairs, tables, candles, the run-of-show — handled. You don't lift a finger.",
  },
  {
    n: "04",
    icon: <PartyPopper className="w-5 h-5" />,
    title: "You enjoy the day",
    body: "This is the whole point. You show up and be with your people. We take care of everything behind the scenes.",
  },
];

export function Process() {
  return (
    <section
      id="how-we-work"
      className="relative py-24 md:py-36 bg-[var(--cream)]/60 border-y border-[var(--border)]/60"
    >
      <div className="container-soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: intro + image */}
          <FadeIn className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
              How we work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] text-[var(--charcoal)]">
              Four steps. No surprises.
            </h2>
            <p className="mt-5 font-sans text-base md:text-lg text-[var(--charcoal)]/70 leading-relaxed">
              Planning an event shouldn't feel like a mystery. Here's how it
              goes from the first hello to the last guest leaving.
            </p>

            <div className="mt-8 kenburns-hover-wrap relative overflow-hidden rounded-2xl border border-[var(--border)]/70 aspect-[4/3]">
              <img
                src={IMAGES.events.process}
                alt="Event planner's flat-lay with notebook, stationery and florals on a table"
                loading="lazy"
                className="kenburns-img w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          {/* Right: steps */}
          <div className="lg:col-span-7">
            <ol className="space-y-3">
              {STEPS.map((s, i) => (
                <FadeIn key={s.n} delay={i * 90}>
                  <li className="group relative rounded-2xl border border-[var(--border)]/70 bg-[var(--paper)]/70 p-6 md:p-7 hover:bg-[var(--paper)] transition-colors">
                    <div className="flex items-start gap-5">
                      <div className="shrink-0 flex flex-col items-center">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--terracotta)]/12 text-[var(--terracotta-deep)]">
                          {s.icon}
                        </span>
                        <span className="mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--charcoal)]/40">
                          {s.n}
                        </span>
                      </div>
                      <div className="flex-1 pt-0.5">
                        <h3 className="font-serif text-2xl md:text-[1.7rem] text-[var(--charcoal)]">
                          {s.title}
                        </h3>
                        <p className="mt-2 font-sans text-sm md:text-base text-[var(--charcoal)]/70 leading-relaxed">
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
