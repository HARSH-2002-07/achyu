"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#craft", label: "What We Plan" },
  { href: "#how-we-work", label: "How We Work" },
  { href: "#gallery", label: "Past Events" },
  { href: "#calendar", label: "Availability" },
  { href: "#consult", label: "Say Hello" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-paper/80 backdrop-blur-md border-b border-[var(--border)]/70 shadow-[0_1px_0_rgba(58,53,48,0.04)]"
          : "bg-transparent"
      )}
    >
      <nav className="container-soft flex items-center justify-between py-4 md:py-5">
        <a
          href="#top"
          onClick={(e) => handleNav(e, "#top")}
          className="group flex flex-col leading-none"
          aria-label="The Achyu Event Planner — home"
        >
          <span className="font-serif text-xl md:text-2xl tracking-tight text-[var(--charcoal)]">
            The Achyu
          </span>
          <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-[var(--sage-deep)] mt-1">
            Event Planner
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="relative font-sans text-sm text-[var(--charcoal)]/80 hover:text-[var(--charcoal)] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[var(--terracotta)] after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#consult"
            onClick={(e) => handleNav(e, "#consult")}
            className="inline-flex items-center rounded-full bg-[var(--terracotta)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] shadow-[0_6px_20px_-8px_rgba(201,123,92,0.7)] hover:bg-[var(--terracotta-deep)] transition-colors"
          >
            Say hello
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--charcoal)] hover:bg-[var(--sand)]/60 transition-colors"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-400 bg-paper/95 backdrop-blur-md border-b border-[var(--border)]",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <ul className="container-soft flex flex-col gap-1 py-4">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="block py-3 font-serif text-lg text-[var(--charcoal)] border-b border-[var(--border)]/60"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href="#consult"
              onClick={(e) => handleNav(e, "#consult")}
              className="block text-center rounded-full bg-[var(--terracotta)] px-5 py-3 text-sm font-medium text-[var(--paper)]"
            >
              Say hello
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
