import { MapPinned, Phone } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import { IMAGES } from "@/components/site/images";
import { WhatsAppIcon } from "@/components/site/whatsapp";
import { BookingForm } from "./booking-form";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

const R = IMAGES.ranthambore;

const SERVICES = [
  {
    title: "Hotels & rooms",
    body: "From simple, clean rooms to resorts by the park gate — matched to your budget.",
    image: R.hotels,
    alt: "A heritage-style hotel room with a carved wooden bed",
    cls: "lg:col-span-2 lg:row-span-2",
    big: true,
  },
  {
    title: "Photography & video",
    body: "Photographers and videographers who know Ranthambore.",
    image: R.photography,
    alt: "A videographer filming outdoors",
    cls: "",
  },
  {
    title: "Wedding photo shoots",
    body: "Pre-wedding and wedding shoots among forts, lakes and havelis.",
    image: R.wedding,
    alt: "A couple in traditional Indian wedding attire",
    cls: "",
  },
];

const STEPS = [
  { n: "01", title: "Send a request", body: "Use the form below or WhatsApp us — dates, guests, and what you need." },
  { n: "02", title: "We check & quote", body: "We check room or photographer availability and send a clear quote." },
  { n: "03", title: "Confirm", body: "Confirm by phone or WhatsApp and we hold your room or shoot date. Foreign guests: please carry your passport." },
  { n: "04", title: "Enjoy your stay", body: "We stay on WhatsApp through your trip — pick-ups, timings, anything you need." },
];

export function RanthamboreBody() {
  return (
    <div className="bg-[var(--forest)] text-[var(--paper)]">
      {/* Services bento */}
      <section id="stays" className="py-24 md:py-32">
        <div className="container-soft">
          <FadeIn className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--gold)] mb-5">
                What we arrange
              </p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[var(--paper)]">
                Everything for your <span className="italic text-[var(--gold)]">Ranthambore</span> trip.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-base text-[var(--paper)]/70 leading-relaxed">
              Book one thing or all of it. You deal with one local team — on the
              phone, on WhatsApp, or at our office on Ranthambore Road.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[15.5rem] gap-4">
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={i * 70} className={cn("min-h-[15.5rem]", s.cls)}>
                <article className="group kenburns-hover-wrap relative h-full min-h-[15.5rem] overflow-hidden rounded-3xl">
                  <img src={s.image} alt={s.alt} loading="lazy" className="kenburns-img absolute inset-0 h-full w-full object-cover" />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, rgba(15,20,16,0) 35%, rgba(15,20,16,0.88) 100%)" }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <h3 className={cn("font-serif text-[var(--paper)]", s.big ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl")}>
                      {s.title}
                    </h3>
                    <p className={cn("mt-1.5 font-sans text-sm text-[var(--paper)]/80 leading-relaxed", s.big && "md:text-base max-w-md")}>
                      {s.body}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
            <FadeIn delay={SERVICES.length * 70} className="min-h-[15.5rem] sm:col-span-2 lg:col-span-2">
              <a
                href="#book"
                className="flex h-full min-h-[15.5rem] flex-col justify-between rounded-3xl bg-[var(--gold)] p-7 text-[var(--forest)] hover:brightness-105 transition"
              >
                <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[var(--forest)]/70">
                  Ready when you are
                </span>
                <span className="font-serif text-3xl md:text-4xl leading-tight text-[var(--forest)]">
                  Tell us your dates — we&apos;ll handle the rest.
                </span>
                <span className="font-sans text-sm font-medium">Send a booking request →</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="stays-steps" className="pb-24 md:pb-32">
        <div className="container-soft">
          <FadeIn>
            <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--gold)] mb-5">How booking works</p>
          </FadeIn>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <FadeIn key={s.n} delay={i * 80} as="li">
                <div className="h-full border-t border-[var(--paper)]/20 pt-6">
                  <span className="font-serif text-5xl italic text-[var(--gold)]">{s.n}</span>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--paper)]">{s.title}</h3>
                  <p className="mt-2 font-sans text-sm text-[var(--paper)]/70 leading-relaxed">{s.body}</p>
                </div>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="relative pb-24 md:pb-32">
        <div className="container-soft grid grid-cols-1 lg:grid-cols-12 gap-10">
          <FadeIn className="lg:col-span-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--gold)] mb-5">Booking request</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-[var(--paper)]">
              Stays & shoots booking.
            </h2>
            <p className="mt-5 font-sans text-base text-[var(--paper)]/75 leading-relaxed">
              For Indian and foreign travellers. Send your details and we&apos;ll
              confirm availability and price — nothing is charged until you confirm.
            </p>
            <ul className="mt-8 space-y-3 font-sans text-sm text-[var(--paper)]/85">
              <li>
                <a href={`tel:${CONTACT.phoneTel}`} className="flex items-center gap-3 hover:text-[var(--paper)]">
                  <Phone className="w-4 h-4 text-[var(--gold)]" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[var(--paper)]">
                  <WhatsAppIcon className="w-4 h-4 text-[var(--gold)]" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPinned className="w-4 h-4 text-[var(--gold)]" />
                {CONTACT.address}
              </li>
            </ul>
          </FadeIn>
          <FadeIn delay={120} className="lg:col-span-8">
            <div className="rounded-3xl bg-[var(--paper)] text-[var(--charcoal)] p-6 md:p-10 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)]">
              <BookingForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
