import { Instagram } from "lucide-react";

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.311-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.971 1.172-4.971s-.299-.6-.299-1.486c0-1.392.806-2.432 1.81-2.432.854 0 1.265.641 1.265 1.41 0 .859-.547 2.143-.829 3.331-.236.995.499 1.807 1.481 1.807 1.777 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288c-.075.315-.243.995-.276 1.135-.043.183-.144.222-.331.134-1.235-.575-2.007-2.379-2.007-3.83 0-3.12 2.268-5.993 6.541-5.993 3.434 0 6.106 2.449 6.106 5.721 0 3.416-2.153 6.166-5.143 6.166-1.005 0-1.949-.522-2.272-1.139l-.617 2.353c-.224.859-.827 1.933-1.232 2.588.927.286 1.91.44 2.932.44 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--charcoal)] text-[var(--paper)]">
      <div className="container-soft py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-6">
            <div className="flex flex-col">
              <span className="font-serif text-3xl text-[var(--paper)]">The Achyu</span>
              <span className="font-sans text-[11px] uppercase tracking-[0.34em] text-[var(--sand)] mt-1">
                Event Planner
              </span>
            </div>
            <p className="mt-5 max-w-md font-sans text-sm md:text-base text-[var(--paper)]/70 leading-relaxed">
              We&apos;re a small studio that plans weddings and gatherings the
              way we&apos;d want our own done — with care, and without the rush.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-[var(--sand)]/80 mb-4">
              Visit
            </p>
            <ul className="space-y-2 font-sans text-sm text-[var(--paper)]/80">
              <li>
                <a href="#craft" className="hover:text-[var(--paper)] transition-colors">
                  What We Plan
                </a>
              </li>
              <li>
                <a href="#how-we-work" className="hover:text-[var(--paper)] transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[var(--paper)] transition-colors">
                  Past Events
                </a>
              </li>
              <li>
                <a href="#calendar" className="hover:text-[var(--paper)] transition-colors">
                  Availability
                </a>
              </li>
              <li>
                <a href="#consult" className="hover:text-[var(--paper)] transition-colors">
                  Say Hello
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-[var(--sand)]/80 mb-4">
              Say Hello
            </p>
            <a
              href="mailto:hello@achyuevents.com"
              className="font-serif text-xl text-[var(--paper)] hover:text-[var(--terracotta)] transition-colors break-all"
            >
              hello@achyuevents.com
            </a>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--paper)]/25 text-[var(--paper)]/80 hover:text-[var(--paper)] hover:border-[var(--paper)]/60 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--paper)]/25 text-[var(--paper)]/80 hover:text-[var(--paper)] hover:border-[var(--paper)]/60 transition-colors"
              >
                <PinterestIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-[var(--paper)]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-[var(--paper)]/55">
            © {new Date().getFullYear()} The Achyu Event Planner.
          </p>
          <p className="font-sans text-xs text-[var(--paper)]/45 italic">
            Made by hand, with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
