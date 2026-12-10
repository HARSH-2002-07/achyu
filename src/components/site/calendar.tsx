"use client";

import * as React from "react";
import { ChevronDown, MapPin, CheckCircle2 } from "lucide-react";
import { FadeIn } from "./fade-in";
import { cn } from "@/lib/utils";

interface Slot {
  id: string;
  date: string;
  weekday: string;
  type: string;
  status: "open" | "waitlist" | "full";
  statusLabel: string;
  venue: string;
  prerequisites: string[];
}

const SLOTS: Slot[] = [
  {
    id: "s1",
    date: "Mar 14",
    weekday: "Friday",
    type: "Spring Weddings — Intimate",
    status: "open",
    statusLabel: "3 slots open",
    venue: "The Linen Loft",
    prerequisites: [
      "50% deposit to reserve",
      "Guest count range (20–80)",
      "A 30-minute vision call",
    ],
  },
  {
    id: "s2",
    date: "Apr 05",
    weekday: "Saturday",
    type: "Birthday Celebrations",
    status: "open",
    statusLabel: "2 slots open",
    venue: "Garden Pavilion",
    prerequisites: [
      "50% deposit to reserve",
      "Approximate guest count",
      "A theme or vibe, if you have one",
    ],
  },
  {
    id: "s3",
    date: "May 19",
    weekday: "Monday",
    type: "Anniversary Dinners",
    status: "waitlist",
    statusLabel: "Waitlist",
    venue: "The Linen Loft",
    prerequisites: [
      "Join the waitlist — no deposit",
      "Approximate guest count",
      "One sentence on the feeling you want",
    ],
  },
  {
    id: "s4",
    date: "Jun 08",
    weekday: "Sunday",
    type: "Garden Weddings — Full Design",
    status: "open",
    statusLabel: "4 slots open",
    venue: "Garden Pavilion",
    prerequisites: [
      "50% deposit to reserve",
      "Indoor backup preference",
      "Floral & palette direction",
    ],
  },
  {
    id: "s5",
    date: "Jul 21",
    weekday: "Monday",
    type: "Summer Parties",
    status: "full",
    statusLabel: "Fully booked",
    venue: "Atelier No. 7",
    prerequisites: [
      "Closed for this date",
      "Ask about our August release",
      "Join the early-notice list",
    ],
  },
  {
    id: "s6",
    date: "Sep 13",
    weekday: "Saturday",
    type: "Corporate Off-sites & Launches",
    status: "open",
    statusLabel: "1 slot open",
    venue: "Garden Pavilion",
    prerequisites: [
      "50% deposit to reserve",
      "Guest count range (40–140)",
      "Vision call + venue walkthrough",
    ],
  },
];

const STATUS_STYLES: Record<Slot["status"], string> = {
  open: "text-[var(--sage-deep)] border-[var(--sage)]/40 bg-[var(--sage)]/10",
  waitlist:
    "text-[var(--terracotta-deep)] border-[var(--terracotta)]/40 bg-[var(--terracotta)]/10",
  full: "text-[var(--charcoal)]/55 border-[var(--border)] bg-[var(--sand)]/40",
};

function SlotRow({ slot, open, onToggle }: { slot: Slot; open: boolean; onToggle: () => void }) {
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [maxH, setMaxH] = React.useState("0px");

  React.useEffect(() => {
    if (!panelRef.current) return;
    if (open) {
      setMaxH(`${panelRef.current.scrollHeight}px`);
    } else {
      setMaxH("0px");
    }
  }, [open]);

  return (
    <div
      className={cn(
        "border-b border-[var(--border)]/70 transition-colors",
        open ? "bg-[var(--cream)]/50" : "bg-transparent hover:bg-[var(--cream)]/30"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`panel-${slot.id}`}
        className="w-full text-left py-5 md:py-6 px-2 md:px-4 grid grid-cols-12 items-center gap-3 md:gap-4"
      >
        <div className="col-span-3 md:col-span-2 flex flex-col">
          <span className="font-serif text-2xl md:text-3xl text-[var(--charcoal)] leading-none">
            {slot.date}
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[var(--charcoal)]/55 mt-1">
            {slot.weekday}
          </span>
        </div>
        <div className="col-span-6 md:col-span-7">
          <span className="font-sans text-sm md:text-base text-[var(--charcoal)]">
            {slot.type}
          </span>
        </div>
        <div className="col-span-3 md:col-span-2 flex justify-end md:justify-start">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1 font-sans text-[11px] tracking-wide whitespace-nowrap",
              STATUS_STYLES[slot.status]
            )}
          >
            {slot.statusLabel}
          </span>
        </div>
        <div className="hidden md:flex md:col-span-1 justify-end">
          <ChevronDown
            className={cn(
              "w-5 h-5 text-[var(--charcoal)]/60 transition-transform duration-400",
              open && "rotate-180"
            )}
          />
        </div>
      </button>

      <div
        id={`panel-${slot.id}`}
        role="region"
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
        style={{ maxHeight: maxH }}
      >
        <div ref={panelRef} className="px-2 md:px-4 pb-6 md:pb-7 grid md:grid-cols-2 gap-5 md:gap-8">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--sage-deep)] mb-2">
              Venue
            </p>
            <p className="flex items-center gap-2 font-serif text-xl md:text-2xl text-[var(--charcoal)]">
              <MapPin className="w-4 h-4 text-[var(--terracotta)]" />
              {slot.venue}
            </p>
          </div>
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--sage-deep)] mb-2">
              What we&apos;ll need
            </p>
            <ul className="space-y-1.5">
              {slot.prerequisites.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2 font-sans text-sm text-[var(--charcoal)]/75"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-[var(--sage)] shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Calendar() {
  const [openId, setOpenId] = React.useState<string | null>(SLOTS[0].id);

  return (
    <section id="calendar" className="relative py-24 md:py-36">
      <div className="container-soft">
        <FadeIn className="max-w-2xl">
          <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
            Availability
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[var(--charcoal)]">
            When we&apos;re free.
          </h2>
          <p className="mt-5 font-sans text-base md:text-lg text-[var(--charcoal)]/70 leading-relaxed">
            These are our open dates for the season. Tap any row to see the venue
            and what we&apos;ll need from you to get started.
          </p>
        </FadeIn>

        <FadeIn delay={120} className="mt-12 md:mt-16">
          <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--paper)]/60 overflow-hidden">
            {SLOTS.map((slot) => (
              <SlotRow
                key={slot.id}
                slot={slot}
                open={openId === slot.id}
                onToggle={() =>
                  setOpenId((cur) => (cur === slot.id ? null : slot.id))
                }
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
