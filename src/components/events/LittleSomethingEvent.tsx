import Image from "next/image";
import { Calendar, CheckCircle2, Mail, MapPin, Palette, Puzzle, Quote, Star, StickyNote } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { TiltCard } from "@/components/TiltCard";
import { littleSomething } from "@/lib/data";

const highlightIcons = { mail: Mail, palette: Palette, puzzle: Puzzle, notes: StickyNote };

/**
 * A Little Something: the concluded post-Diwali experience at Crazy Coffee.
 * Sits under The Receipt Never Lies on /events. Past tense throughout, with no
 * dates-to-come, tickets or registration wording.
 */
export function LittleSomethingEvent() {
  const e = littleSomething;
  return (
    <section id="a-little-something" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow>{e.eyebrow}</Eyebrow>
        <h2 className="font-display text-4xl leading-[0.95] text-brown md:text-6xl">{e.title}</h2>
        <p className="mt-4 font-display text-lg leading-snug text-blush-deep md:text-xl">{e.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brown/5 px-3.5 py-1.5 text-xs font-semibold text-brown">
            <CheckCircle2 size={14} className="text-blush-deep" /> House Full
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-soft/40 px-3.5 py-1.5 text-xs font-semibold text-blush-deep">
            <CheckCircle2 size={14} /> Event Concluded
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-12">
        <div className="overflow-hidden rounded-3xl border border-beige-soft/60 bg-white/70 shadow-[0_8px_32px_rgba(74,52,44,0.08)]">
          <div className="gingham-strip h-4 w-full" aria-hidden="true" />
          <div className="grid gap-10 p-7 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:p-12">
            <div className="flex flex-col">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wide text-brown">
                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-blush-deep" /> {e.date}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blush-deep" /> {e.venue}</span>
              </div>
              <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-brown-soft md:text-lg">
                {e.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 border-t border-dashed border-brown/20 pt-5 font-display text-sm leading-snug text-brown md:text-base">
                {e.thankYouNote}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-sm md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-brown/10 shadow-[0_10px_28px_rgba(74,52,44,0.14)]">
                <Image
                  src="/images/little-something/envelopes.jpg"
                  alt={e.gallery[0].alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {e.highlights.map((item, i) => {
          const Icon = highlightIcons[item.icon];
          return (
            <Reveal key={item.title} delay={i * 0.06} className="h-full">
              <TiltCard className="group flex h-full flex-col rounded-2xl border border-beige-soft/50 bg-white/70 p-6 transition-[box-shadow,border-color] duration-300 hover:border-blush-deep/60 hover:shadow-[0_14px_32px_rgba(207,118,132,0.18)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blush-soft to-beige-soft text-blush-deep transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-lg text-brown">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brown-soft">{item.description}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {e.gallery.slice(1).map((image, i) => (
          <Reveal key={image.src} delay={(i % 3) * 0.07} className="mb-4 break-inside-avoid">
            <div className="relative overflow-hidden rounded-2xl border-2 border-brown/10 bg-white shadow-[0_4px_16px_rgba(74,52,44,0.06)]">
              <Image
                src={image.src}
                alt={image.alt}
                width={960}
                height={1280}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-20 max-w-2xl text-center">
        <Eyebrow>Guest Notes</Eyebrow>
        <h3 className="font-display text-3xl leading-[0.95] text-brown md:text-5xl">Little words, kindly left</h3>
      </Reveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {e.testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.07} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-beige-soft/40 bg-white/70 p-6 shadow-[0_4px_20px_rgba(74,52,44,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blush-deep/50 hover:shadow-[0_14px_32px_rgba(207,118,132,0.15)] md:p-7">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-blush-deep" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <Quote size={20} className="text-blush-soft" aria-hidden="true" />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-brown-soft">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-5 font-display text-base text-brown">{t.name}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
