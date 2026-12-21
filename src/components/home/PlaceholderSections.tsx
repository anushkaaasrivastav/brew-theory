"use client";

import { Eyebrow, Reveal } from "@/components/ui";
import { ChristmasEventCard } from "@/components/christmas/EventCardChristmas";
import { Quote, Store, ExternalLink } from "lucide-react";
import { FeaturedEventCard, BrewRoomEventCard } from "@/components/home/EventCard";

export function UpcomingEvents() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Our Events</Eyebrow>
        <h2 className="font-display text-4xl leading-[0.95] text-brown md:text-6xl">
          Christmas plans, and our story so far
        </h2>
        <p className="mt-4 text-base text-brown-soft">
          Christmas à la Carte, The Brew Room online, and our first café mystery. Follow us on
          Instagram to be first to know when new dates drop.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        <Reveal>
          <ChristmasEventCard />
        </Reveal>
        <Reveal delay={0.08}>
          <BrewRoomEventCard />
        </Reveal>
        <Reveal delay={0.16}>
          <FeaturedEventCard />
        </Reveal>
      </div>
    </section>
  );
}

const homeTestimonials = [
  {
    "name": "Vartika Agnihotri",
    "quote": "Every clue felt intentional, every suspect had us second-guessing ourselves, and the final reveal was incredible.",
    "event": "The Receipt Never Lies"
  },
  {
    "name": "Atharv",
    "quote": "The production quality genuinely surprised me.",
    "event": "The Receipt Never Lies"
  },
  {
    "name": "Shweta",
    "quote": "The attention to detail was amazing.",
    "event": "The Receipt Never Lies"
  },
  {
    "name": "Advik",
    "quote": "Amazing storytelling, clever puzzles, and an ending that genuinely surprised us.",
    "event": "The Receipt Never Lies"
  },
  {
    "name": "Navya",
    "quote": "Such a cute concept! Loved how thoughtfully everything was put together.",
    "event": "A Little Something"
  },
  {
    "name": "Amitesh",
    "quote": "Something different from the usual café outings. Had a genuinely good time.",
    "event": "A Little Something"
  },
  {
    "name": "Avyan",
    "quote": "Went in not knowing what to expect but ended up having a lot of fun. Would definitely come again.",
    "event": "A Little Something"
  }
];

export function Testimonials() {
  return (
    <section className="bg-cream-deep/50 px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Community Voices</Eyebrow>
          <h2 className="font-display text-4xl leading-[0.95] text-brown md:text-6xl">
            Stories from our first experiences
          </h2>
          <p className="mt-4 text-base text-brown-soft">
            Little words from the people who made our experiences what they were.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {homeTestimonials.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-beige-soft/50 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blush-deep/50 hover:shadow-[0_12px_28px_rgba(207,118,132,0.15)]">
                <Quote size={22} className="text-blush-soft" />
                <blockquote className="mt-4 text-base leading-relaxed text-brown">“{review.quote}”</blockquote>
                <div className="mt-6">
                  <p className="font-semibold text-brown">{review.name}</p>
                  <p className="mt-1 text-xs text-brown-soft">{review.event}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnerCafes() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Partner Cafés</Eyebrow>
        <h2 className="font-display text-4xl leading-[0.95] text-brown md:text-6xl">
          Building our first café partnerships
        </h2>
        <p className="mt-4 text-base text-brown-soft">
          Want to be our next café partner? Let&apos;s talk.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
        <Reveal>
          <a
            href="https://share.google/VNrA60flUTPvQJaQa"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-beige-soft/60 bg-white/70 p-3 text-center text-brown transition-all duration-300 hover:-translate-y-1 hover:border-blush-deep/60 hover:shadow-[0_12px_28px_rgba(207,118,132,0.15)]"
          >
            <Store size={24} className="text-blush-deep" />
            <span className="text-sm font-semibold leading-tight">VIJ HOUSE CAFE</span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-brown-soft opacity-0 transition-opacity group-hover:opacity-100">
              View location <ExternalLink size={11} />
            </span>
          </a>
        </Reveal>
        {[
          { name: "CRAZY COFFEE LUCKNOW", href: "https://share.google/V6liUhNGoRZXCDrwc" },
          { name: "MELTING POINT", href: "https://share.google/yeVcVlyb1MNKNX7W5" },
        ].map((cafe, i) => (
          <Reveal key={cafe.name} delay={(i + 1) * 0.06}>
            <a href={cafe.href} target="_blank" rel="noopener noreferrer"
              className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-beige-soft/60 bg-white/70 p-3 text-center text-brown transition-all duration-300 hover:-translate-y-1 hover:border-blush-deep/60 hover:shadow-[0_12px_28px_rgba(207,118,132,0.15)]">
              <Store size={24} className="text-blush-deep" />
              <span className="text-sm font-semibold leading-tight">{cafe.name}</span>
              <span className="flex items-center gap-1 text-[11px] font-medium text-brown-soft opacity-0 transition-opacity group-hover:opacity-100">
                View location <ExternalLink size={11} />
              </span>
            </a>
          </Reveal>
        ))}
        <Reveal delay={0.18}>
          <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-beige-soft bg-white/50 text-brown-soft/50">
            <Store size={26} />
            <span className="text-xs">Coming soon</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
