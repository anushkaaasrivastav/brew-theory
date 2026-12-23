import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/caveat/600.css";
import BingoGame from "./BingoGame";

export const metadata: Metadata = {
  title: "A Very Merry Bingo",
  description: "A Christmas photo scavenger hunt by The Brew Theory. Little moments worth capturing.",
};

export const viewport: Viewport = { themeColor: "#f4ebd5" };

export default function Page() {
  return <BingoGame />;
}
