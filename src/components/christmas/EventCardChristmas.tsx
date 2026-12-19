"use client";

import { Calendar, MapPin } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";
import { ExploreButton } from "./ExploreButton";
import { useIsPast } from "./useIsPast";
import { christmas } from "@/lib/christmas";

export function ChristmasEventCard() {
  const past = useIsPast();
  return (
    <TiltCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#234436]/20 bg-[#F7F0E3] p-6">
      <div className="flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-wide">
        <span className="rounded-full bg-[#234436] px-2.5 py-1 text-[#F7F0E3]">{past ? "Past Event" : "Upcoming"}</span>
        <span className="rounded-full border border-dashed border-[#A51D2D]/60 px-2.5 py-1 text-[#A51D2D]">Christmas Special</span>
      </div>
      <h3 className="mt-4 font-display text-xl text-[#A51D2D]">{christmas.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-brown-soft">{christmas.shortDescription}</p>
      <p className="mt-3 font-display text-lg font-semibold text-[#234436]">{christmas.price}</p>
      <div className="mt-auto flex flex-col gap-3 pt-5">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wide text-[#234436]">
          <span className="flex items-center gap-1.5"><MapPin size={13} /> {christmas.venue}</span>
          <span className="flex items-center gap-1.5"><Calendar size={13} /> {christmas.date}</span>
        </div>
        <ExploreButton />
      </div>
    </TiltCard>
  );
}

/** Keeps the event listed under past events once it is over. */
export function ChristmasPastSection() {
  if (!useIsPast()) return null;
  return (
    <section className="mx-auto max-w-md px-5 py-12">
      <ChristmasEventCard />
    </section>
  );
}
