import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { WhatsAppIcon } from "./whatsapp";

const COLS = [
  {
    title: "Ranthambore",
    links: [
      { href: "#safari-services", label: "Safari & hotels" },
      { href: "#safari-guide", label: "Safari guide" },
      { href: "#book", label: "Book a safari" },
    ],
  },
  {
    title: "Events",
    links: [
      { href: "#craft", label: "What we plan" },
      { href: "#gallery", label: "Past events" },
      { href: "#consult", label: "Plan an event" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--charcoal)] text-[var(--paper)]">
      <div className="container-soft pt-20 pb-10">
        <p className="font-serif text-[22vw] lg:text-[13rem] leading-[0.8] tracking-tight text-[var(--paper)]/[0.07] select-none" aria-hidden>
          Achyu
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-4">
              <Image src="/brand/logo-mark.png" alt="" width={894} height={460} className="h-11 w-auto" />
              <span className="font-serif text-3xl text-[var(--paper)]">Achyu Group</span>
            </div>
            <p className="mt-4 max-w-sm font-sans text-sm md:text-base text-[var(--paper)]/70 leading-relaxed">
              A family business from Ranthambore Road — tiger safaris, stays
              and photography, and events planned with care.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-[var(--sand)]/80 mb-4">{c.title}</p>
              <ul className="space-y-2 font-sans text-sm text-[var(--paper)]/80">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-[var(--paper)] transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-[var(--sand)]/80 mb-4">Contact</p>
            <ul className="space-y-3 font-sans text-sm text-[var(--paper)]/85">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--sand)]" />
                <span>{CONTACT.address}</span>
              </li>
              <li>
                <a href={`tel:${CONTACT.phoneTel}`} className="flex gap-3 hover:text-[var(--paper)]">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[var(--sand)]" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-[var(--paper)]">
                  <WhatsAppIcon className="w-4 h-4 mt-0.5 shrink-0 text-[var(--sand)]" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex gap-3 hover:text-[var(--paper)] break-all">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[var(--sand)]" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-[var(--paper)]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-[var(--paper)]/55">
            © {new Date().getFullYear()} Achyu Group. All rights reserved.
          </p>
          <p className="font-sans text-xs text-[var(--paper)]/45">
            Photos via{" "}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--paper)]/70">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
