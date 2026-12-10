import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import { WhatsAppIcon } from "@/components/site/whatsapp";
import { CONTACT } from "@/lib/contact";

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  "Ranthambore Road, Sawai Madhopur, Rajasthan"
)}&z=13&output=embed`;

export function ContactSection() {
  const items = [
    { icon: <Phone className="w-5 h-5" />, label: "Call", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phoneTel}` },
    { icon: <WhatsAppIcon className="w-5 h-5" />, label: "WhatsApp", value: CONTACT.phoneDisplay, href: CONTACT.whatsappUrl, external: true },
    { icon: <MapPin className="w-5 h-5" />, label: "Visit", value: CONTACT.address, wide: true },
    { icon: <Mail className="w-5 h-5" />, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, wide: true },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-soft grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <FadeIn className="lg:col-span-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">Contact</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[var(--charcoal)]">
            Come say <span className="italic text-[var(--terracotta-deep)]">hello.</span>
          </h2>
          <p className="mt-5 max-w-md font-sans text-base text-[var(--charcoal)]/70 leading-relaxed">
            One number, one inbox for every Achyu business. Call, WhatsApp or
            email — whichever is easiest. We reply to every message ourselves.
          </p>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map((c) => {
              const body = (
                <>
                  <span className="text-[var(--terracotta-deep)]">{c.icon}</span>
                  <span className="mt-3 block font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--charcoal)]/55">
                    {c.label}
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[var(--charcoal)] break-words">{c.value}</span>
                </>
              );
              const cls = "block h-full rounded-2xl border border-[var(--border)]/80 bg-[var(--cream)]/60 p-5";
              return (
                <li key={c.label} className={c.wide ? "sm:col-span-2" : undefined}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className={`${cls} hover:bg-[var(--sand)]/60 transition-colors`}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeIn>
        <FadeIn delay={120} className="lg:col-span-6 min-h-[22rem]">
          <div className="h-full min-h-[22rem] overflow-hidden rounded-3xl border border-[var(--border)]/80 bg-[var(--cream)]">
            <iframe
              title="Map: Ranthambore Road, Sawai Madhopur"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[22rem] border-0 grayscale-[30%]"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
