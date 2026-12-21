import type { Metadata } from "next";
import { HomeFeature } from "@/components/christmas/HomeFeature";
import { ChristmasPastSection } from "@/components/christmas/EventCardChristmas";
import { EventsHero } from "@/components/events/EventsHero";
import { CaseRecap } from "@/components/events/CaseRecap";
import { WinningTeamSection } from "@/components/events/WinningTeamSection";
import { WhatYoullExperience } from "@/components/events/WhatYoullExperience";
import { EventTimeline } from "@/components/events/EventTimeline";
import { GallerySection } from "@/components/events/GallerySection";
import { TestimonialsSection } from "@/components/events/TestimonialsSection";
import { EventFAQ } from "@/components/events/EventFAQ";
import { EventClosedNotice } from "@/components/events/EventClosedNotice";
import { LittleSomethingEvent } from "@/components/events/LittleSomethingEvent";
import { BrewRoomFeature } from "@/components/events/BrewRoomFeature";
import { MoreExperiences } from "@/components/events/MoreExperiences";
import { ClosingBanner } from "@/components/events/ClosingBanner";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Christmas à la Carte: 23 December at Melting Point, Lucknow, with group passes at ₹399. Explore previous Brew Theory events, including A Little Something at Crazy Coffee, and The Brew Room.",
};

export default function EventsPage() {
  return (
    <>
      <HomeFeature />
      <EventsHero />
      <CaseRecap />
      <WinningTeamSection />
      <WhatYoullExperience />
      <EventTimeline />
      <GallerySection />
      <TestimonialsSection />
      <EventFAQ />
      <EventClosedNotice />
      <LittleSomethingEvent />
      <BrewRoomFeature />
      <MoreExperiences />
      <ChristmasPastSection />
      <ClosingBanner />
    </>
  );
}
