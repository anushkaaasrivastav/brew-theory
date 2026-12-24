import type { Metadata } from "next";
import { ChristmasRecap } from "@/components/christmas/ChristmasRecap";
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
    "Look back at The Brew Theory's experiences: Christmas à la Carte at Melting Point, A Little Something at Crazy Coffee, The Receipt Never Lies, and The Brew Room.",
};

export default function EventsPage() {
  return (
    <>
      <ChristmasRecap />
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
      <ClosingBanner />
    </>
  );
}
