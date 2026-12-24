/**
 * Christmas à la Carte: the concluded festive experience at Melting Point.
 * Housefull and over, so it never carries ticket or registration wording.
 */
const images = "/images/christmas-a-la-carte";

export const christmas = {
  name: "Christmas à la Carte",
  path: "/events/christmas-a-la-carte",
  eyebrow: "Christmas Experience",
  date: "23 December 2026",
  displayDate: "23rd December 2026",
  venue: "Melting Point Café, Lucknow",
  tagline: "Christmas, served a little differently.",
  shortDescription:
    "Our third in-person experience: a self-guided festive tasting menu of puzzles, mystery, craft and letters to our future selves.",
  /** Permanently closed. There is no registration form or Web3Forms key any more. */
  registrationsOpen: false,
  description: [
    "Christmas à la Carte was The Brew Theory's third in-person experience, designed as a self-guided festive tasting menu of activities rather than food.",
    "Each group received a specially curated envelope containing seven little experiences. From solving festive puzzles and investigating a classified mystery to making Christmas crafts, discovering personalised fortunes for 2027 and writing letters to their future selves, participants explored the experience at their own tables.",
    "The evening also featured an interactive digital scavenger hunt and a timed mystery challenge, with a special prize for cracking the case in under five minutes. Every group took home a candle and a little piece of Christmas.",
    "What began with six carefully assembled envelopes turned into a housefull evening of creativity, competition and Christmas festivities.",
  ],
  highlights: [
    { icon: "paper" as const, title: "The Merry Little Paper", description: "A specially designed Christmas activity paper filled with festive puzzles, games and holiday nostalgia." },
    { icon: "mystery" as const, title: "Operation Silent Night", description: "An immersive mystery case featuring classified documents, hidden clues and a five-minute challenge to claim a prize." },
    { icon: "craft" as const, title: "A Little Christmas Craft", description: "A hands-on paper crafting activity that invited participants to make something festive of their own." },
    { icon: "bingo" as const, title: "Christmas Bingo", description: "An interactive digital scavenger hunt that brought participants away from their tables to complete photo-based challenges." },
    { icon: "fortune" as const, title: "A Little Christmas Fortune", description: "A digital paper fortune teller that revealed a little message for 2027, complete with a downloadable keepsake." },
    { icon: "letter" as const, title: "To Me, Next Christmas", description: "A handwritten letter to one's future self, meant to be opened in December 2027." },
    { icon: "light" as const, title: "A Little Light", description: "A candle gifted to every participating group as a festive keepsake." },
  ],
  featuredImage: {
    src: `${images}/cracking-the-case.jpg`,
    alt: "Participants leaning over the Final Intelligence Report and case clues at a café table",
    width: 2576,
    height: 1717,
  },
  gallery: [
    { src: `${images}/welcome-table.jpg`, alt: "Christmas à la Carte menus, ribbon-wrapped candles and Brew Theory gift bags laid out under festive garlands", width: 1932, height: 2576 },
    { src: `${images}/comparing-clues.jpg`, alt: "Two participants comparing case papers and The December Gazette over a table of activity materials", width: 1717, height: 2576 },
    { src: `${images}/table-at-work.jpg`, alt: "A participant watching teammates huddle over their activity sheets", width: 2576, height: 1717 },
    { src: `${images}/intelligence-report.jpg`, alt: "Hands filling in the Final Intelligence Report and reading through The December Gazette", width: 1717, height: 2576 },
    { src: `${images}/menu-and-candle.jpg`, alt: "The Christmas à la Carte tasting menu beside a Brew Theory gift bag and candle", width: 1932, height: 2576 },
    { src: `${images}/puzzles-and-clues.jpg`, alt: "Two participants working through a word search, a crossword and intercepted notes", width: 1717, height: 2576 },
    { src: `${images}/case-files.jpg`, alt: "A participant gathering her menu and case files on a café table", width: 1717, height: 2576 },
    { src: `${images}/sofa-investigators.jpg`, alt: "Two participants on a café sofa piecing clues together", width: 1717, height: 2576 },
    { src: `${images}/gingerbread-corner.jpg`, alt: "Menus and gift bags in front of the gingerbread house and Christmas tree display", width: 1932, height: 2576 },
  ],
  testimonials: [
    { name: "Viraj", quote: "Such a fun concept! We got way more competitive than we expected. Definitely something different from the usual café plans." },
    { name: "Prashasti", quote: "I loved how much thought went into every little detail. From the activities to the little takeaways, everything felt so personal and Christmassy." },
    { name: "Abhishek", quote: "The mystery challenge was probably my favourite part. Really enjoyed the whole experience and would definitely come for another Brew Theory event." },
  ],
  founderNote:
    "To everyone who spent a little part of their Christmas with us, thank you. Watching something I put together come to life at your tables made the entire experience worth it.",
  founderSignOff: "Until the next little something,",
  founder: "Anushka, Founder of The Brew Theory",
};
