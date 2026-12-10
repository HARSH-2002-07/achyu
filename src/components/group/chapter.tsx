import Image from "next/image";
import { FadeIn } from "@/components/site/fade-in";

interface ChapterProps {
  id: string;
  n: string;
  title: string;
  accent: string;
  body: string;
  image: string;
  alt: string;
  tags: string[];
  cta: { href: string; label: string };
  /** Show the full brand logo (light version) instead of the text title. */
  logo?: boolean;
}

/** Full-bleed opener that starts each business "chapter" on the single page. */
export function Chapter({ id, n, title, accent, body, image, alt, tags, cta, logo }: ChapterProps) {
  return (
    <section id={id} className="relative min-h-[88svh] flex items-end overflow-hidden bg-[var(--charcoal)]">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover animate-breath"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(20,18,16,0.82) 0%, rgba(20,18,16,0.45) 45%, rgba(20,18,16,0.05) 75%), linear-gradient(0deg, rgba(20,18,16,0.6), transparent 45%)",
        }}
      />
      <div className="relative z-10 container-soft w-full pb-16 md:pb-24 pt-32">
        <FadeIn className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-5xl md:text-6xl text-[var(--sand)]">{n}</span>
            <span className="h-px w-16 bg-[var(--paper)]/40" />
            <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--paper)]/75">
              Chapter {n}
            </span>
          </div>
          {logo ? (
            <h2 className="mt-8">
              <span className="sr-only">
                {title} {accent}
              </span>
              <Image
                src="/brand/logo-full-light.png"
                alt=""
                width={1498}
                height={840}
                className="h-auto w-[17rem] sm:w-[22rem] lg:w-[26rem] drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              />
            </h2>
          ) : (
            <h2 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.98] text-[var(--paper)]">
              {title}
              <br />
              <span className="italic text-[var(--sand)]">{accent}</span>
            </h2>
          )}
          <p className="mt-6 max-w-lg font-sans text-base md:text-lg text-[var(--paper)]/85 leading-relaxed">
            {body}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--paper)]/30 bg-[var(--paper)]/10 backdrop-blur-sm px-3.5 py-1.5 font-sans text-xs text-[var(--paper)]/90"
              >
                {t}
              </span>
            ))}
          </div>
          <a
            href={cta.href}
            className="mt-9 inline-flex items-center justify-center rounded-full bg-[var(--paper)] px-7 py-3.5 text-sm md:text-base font-medium text-[var(--charcoal)] hover:bg-[var(--sand)] transition-colors"
          >
            {cta.label}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
