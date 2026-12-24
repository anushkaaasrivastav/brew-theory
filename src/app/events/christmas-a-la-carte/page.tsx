import type { Metadata } from "next";
import { ChristmasRecap } from "@/components/christmas/ChristmasRecap";
import { christmas } from "@/lib/christmas";

const title = "Christmas à la Carte: Event Recap";
const description =
  "A look back at Christmas à la Carte, The Brew Theory's housefull festive experience at Melting Point Café, Lucknow, on 23 December 2026: photos, highlights and guest notes.";
const url = `https://brew-theory-vert.vercel.app${christmas.path}`;
const images = [{ url: christmas.featuredImage.src, width: christmas.featuredImage.width, height: christmas.featuredImage.height, alt: christmas.featuredImage.alt }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "The Brew Theory", images, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [christmas.featuredImage.src] },
};

export default function ChristmasPage() {
  return (
    <div className="bg-[#F7F0E3]">
      <ChristmasRecap titleAs="h1" />
    </div>
  );
}
