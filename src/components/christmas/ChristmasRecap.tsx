import Image from "next/image";
import { Calendar, CheckCircle2, Flame, Grid3x3, Mail, MapPin, Newspaper, Quote, Scissors, Search, Sparkles, Star } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { TiltCard } from "@/components/TiltCard";
import { christmas } from "@/lib/christmas";

const highlightIcons = { paper: Newspaper, mystery: Search, craft: Scissors, bingo: Grid3x3, fortune: Sparkles, letter: Mail, light: Flame };

/**
 * Post-event recap, modelled on LittleSomethingEvent. Used on /events and as
 * the whole of the original event URL, where the title is the page's h1.
 */
export function ChristmasRecap({ titleAs: Title = "h2" }: { titleAs?: "h1" | "h2" }) {
  const e = christmas;
  return (
    <section id="christmas-a-la-carte" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow>{e.eyebrow}</Eyebrow>
        <Title className="font-display text-4xl leading-[0.95] text-[#A51D2D] md:text-6xl">{e.name}</Title>
        <p className="mt-4 font-display text-lg leading-snug text-[#234436] md:text-xl">{e.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#234436]/10 px-3.5 py-1.5 text-xs font-semibold text-[#234436]">
            <CheckCircle2 size={14} /> House Full
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A51D2D]/10 px-3.5 py-1.5 text-xs font-semibold text-[#A51D2D]">
            <CheckCircle2 size={14} /> Event Concluded
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-12">
        <div className="overflow-hidden rounded-3xl border border-beige-soft/60 bg-white/70 shadow-[0_8px_32px_rgba(74,52,44,0.08)]">
          <div className="gingham-strip h-4 w-full" aria-hidden="true" />
          <div className="grid items-center gap-10 p-7 md:grid-cols-2 md:gap-12 md:p-12">
            <div className="flex flex-col">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wide text-brown">
                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[#A51D2D]" /> {e.displayDate}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-[#A51D2D]" /> {e.venue}</span>
              </div>
              <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-brown-soft md:text-lg">
                {e.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-[#234436]/20 shadow-[0_10px_28px_rgba(74,52,44,0.14)]">
              <Image
                src={e.featuredImage.src}
                alt={e.featuredImage.alt}
                width={e.featuredImage.width}
                height={e.featuredImage.height}
                priority={Title === "h1"}
                sizes="(max-width: 768px) 90vw, 50vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 flex flex-wrap justify-center gap-5">
        {e.highlights.map((item, i) => {
          const Icon = highlightIcons[item.icon];
          return (
            <Reveal key={item.title} delay={(i % 4) * 0.06} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
              <TiltCard className="group flex h-full flex-col rounded-2xl border border-beige-soft/50 bg-white/70 p-6 transition-[box-shadow,border-color] duration-300 hover:border-[#234436]/40 hover:shadow-[0_14px_32px_rgba(35,68,54,0.14)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#234436]/10 text-[#234436] transition-transform duration-300 group-hover:scale-110">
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
        {e.gallery.map((image, i) => (
          <Reveal key={image.src} delay={(i % 3) * 0.07} className="mb-4 break-inside-avoid">
            <div className="overflow-hidden rounded-2xl border-2 border-brown/10 bg-white shadow-[0_4px_16px_rgba(74,52,44,0.06)]">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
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
        <h3 className="font-display text-3xl leading-[0.95] text-brown md:text-5xl">A Few Words from Our Christmas Guests</h3>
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

      <Reveal className="mx-auto mt-16 max-w-2xl border-t border-dashed border-[#A51D2D]/30 pt-10 text-center">
        <p className="text-base leading-relaxed text-brown-soft md:text-lg">{e.founderNote}</p>
        <p className="mt-6 font-display text-lg text-[#234436]">{e.founderSignOff}</p>
        <p className="mt-1 font-display text-lg text-[#A51D2D]">{e.founder}</p>
      </Reveal>
    </section>
  );
}
