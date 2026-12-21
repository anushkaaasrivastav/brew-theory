"use client";

import { Calendar, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui";
import { Poster } from "./Poster";
import { ExploreButton } from "./ExploreButton";
import { useIsPast } from "./useIsPast";
import { christmas } from "@/lib/christmas";

/** Large feature on the homepage and events page while the event is upcoming. */
export function HomeFeature() {
  if (useIsPast()) return null;
  return (
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-3xl bg-[#F7F0E3] p-6 ring-1 ring-[#234436]/15 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-10">
        <div className="mx-auto w-full max-w-sm">
          <Poster />
        </div>
        <Reveal>
          <span className="inline-block rounded-full bg-[#234436] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F7F0E3]">
            Upcoming
          </span>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-[#A51D2D] md:text-6xl">{christmas.name}</h2>
          <p className="mt-3 font-display text-lg text-[#234436]">{christmas.tagline}</p>
          <p className="mt-4 text-base leading-relaxed text-brown-soft">{christmas.shortDescription}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#234436]">
            <span className="flex items-center gap-1.5"><Calendar size={15} /> {christmas.date} · {christmas.timings}</span>
            <span className="flex items-center gap-1.5"><MapPin size={15} /> {christmas.venue}</span>
          </div>
          <p className="mt-4 font-display text-xl font-semibold text-[#A51D2D]">{christmas.price}</p>
          <div className="mt-7">
            <ExploreButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
