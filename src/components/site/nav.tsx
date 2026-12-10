"use client";

import * as React from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: (NavLink & { key: string })[] = [
  { key: "ranthambore", href: "#ranthambore", label: "Ranthambore" },
  { key: "events", href: "#events", label: "Events" },
  { key: "contact", href: "#contact", label: "Contact" },
];

/** Which nav item each section on the page belongs to. */
const SECTION_TO_NAV: Record<string, string> = {
  ranthambore: "ranthambore",
  "safari-services": "ranthambore",
  "safari-guide": "ranthambore",
  "safari-steps": "ranthambore",
  book: "ranthambore",
  events: "events",
  craft: "events",
  "how-we-work": "events",
  gallery: "events",
  calendar: "events",
  consult: "events",
  contact: "contact",
};

export function SiteNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [current, setCurrent] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the business whose section is in the middle of the screen.
  React.useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(SECTION_TO_NAV[e.target.id] ?? null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        solid
          ? "bg-paper/85 backdrop-blur-md border-b border-[var(--border)]/70 shadow-[0_1px_0_rgba(58,53,48,0.04)]"
          : "bg-transparent"
      )}
    >
      <nav className="container-soft flex items-center justify-between gap-6 py-4">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5 shrink-0" aria-label="Achyu Group — back to top">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={894}
            height={460}
            priority
            className="h-9 md:h-12 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
          />
          {/* Logo wordmark: light text over the hero photo, dark text once the bar turns cream */}
          <span className="relative block h-9 md:h-12 aspect-[1482/368]">
            <Image
              src="/brand/wordmark-light.png"
              alt="Achyu — Event Company, Achyu Group"
              fill
              priority
              sizes="200px"
              className={cn("object-contain transition-opacity duration-500", solid ? "opacity-0" : "opacity-100")}
            />
            <Image
              src="/brand/wordmark.png"
              alt=""
              fill
              priority
              sizes="200px"
              className={cn("object-contain transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")}
            />
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => {
            const on = current === l.key;
            return (
              <li key={l.key}>
                <a
                  href={l.href}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 font-sans text-sm transition-colors",
                    solid
                      ? on
                        ? "bg-[var(--charcoal)] text-[var(--paper)]"
                        : "text-[var(--charcoal)]/75 hover:text-[var(--charcoal)]"
                      : on
                        ? "bg-[var(--paper)]/20 text-[var(--paper)]"
                        : "text-[var(--paper)]/80 hover:text-[var(--paper)]"
                  )}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#book"
          className="hidden lg:inline-flex items-center rounded-full bg-[var(--terracotta)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] shadow-[0_6px_20px_-8px_rgba(201,123,92,0.7)] hover:bg-[var(--terracotta-deep)] transition-colors"
        >
          Book a safari
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors",
            solid ? "text-[var(--charcoal)] hover:bg-[var(--sand)]/60" : "text-[var(--paper)] hover:bg-[var(--paper)]/15"
          )}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-500 bg-paper/95 backdrop-blur-md",
          open ? "max-h-[32rem] border-b border-[var(--border)]" : "max-h-0"
        )}
      >
        <ul className="container-soft flex flex-col gap-1 py-4">
          {NAV_LINKS.map((l) => (
            <li key={l.key}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-xl text-[var(--charcoal)] border-b border-[var(--border)]/60"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="block text-center rounded-full bg-[var(--terracotta)] px-5 py-3 text-sm font-medium text-[var(--paper)]"
            >
              Book a safari
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
