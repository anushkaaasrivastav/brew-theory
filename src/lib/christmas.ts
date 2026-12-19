/** Everything editable about Christmas à la Carte lives here. */
export const christmas = {
  name: "Christmas à la Carte",
  path: "/events/christmas-a-la-carte",
  organiser: "The Brew Theory",
  category: "Christmas Special · Offline Experience",
  date: "23 December 2026",
  venue: "Melting Point, Lucknow",
  duration: "Approximately 60 to 90 minutes",
  format: "Self-guided, drop-in experience",
  timings: "Timings to be announced",
  price: "₹399 per group",
  groupPrice: 399,
  groupSizeLimit: null as number | null, // Pending confirmation
  capacity: null as number | null, // shown only when set
  /** The event moves to past events from this moment (India time). */
  endsAt: "2026-12-24T00:00:00+05:30",
  /** Web3Forms key for the "Christmas à la Carte" form. It is public by design. */
  web3formsKey: "c76efe6b-5bc6-47af-9873-d9873e9e4b4e",
  /** Set to false to close the registration form. */
  registrationsOpen: true,
  /** Paste the BookMyShow link here once the event is listed. */
  bookMyShowUrl: "",
  /** Put the poster in public/images/ and set e.g. "/images/christmas-poster.jpg". */
  posterSrc: "",
  tagline: "Christmas, served your way.",
  shortDescription:
    "A little art, a little mystery and a whole lot of festive chaos. Unwrap a curated Christmas experience with your favourite people, one activity at a time.",
};

export const christmasAbout = [
  "Christmas à la Carte is a curated, self-guided Christmas experience by The Brew Theory that brings together creativity, games, mystery and festive activities in a cosy café setting.",
  "Instead of following a fixed workshop or a traditional hosted event, participants receive a specially curated Christmas activity box filled with surprises, creative prompts, challenges and little keepsakes.",
  "Come with your friends, bring a date or enjoy your own company. Pick your activities, order something delicious and experience Christmas at your own pace.",
  "No awkward introductions. No forced interactions. Just good company, good food and a little Christmas chaos.",
];

export const christmasActivities = [
  { icon: "paint" as const, title: "The Christmas Canvas", description: "A festive painting activity. No artistic skills required, just vibes." },
  { icon: "search" as const, title: "A Merry Little Mystery", description: "An interactive mini mystery with clues, evidence and a case waiting to be cracked." },
  { icon: "friends" as const, title: "Friendship Wrapped", description: "A collection of funny, slightly exposing questions and friendship challenges inspired by the year gone by." },
  { icon: "mail" as const, title: "Special Delivery", description: "Write a Christmas postcard or a little note for someone who made your year better." },
  { icon: "game" as const, title: "Festive Nonsense", description: "Mini-games, unexpected challenges and unserious activities to keep the table entertained." },
  { icon: "gift" as const, title: "A Little Something to Keep", description: "A small festive keepsake to take home with you." },
];

export const christmasSteps = [
  "Book your spot.",
  "Arrive at Melting Point during the designated event hours.",
  "Collect your Christmas activity box.",
  "Find a table and order your favourite food or drink.",
  "Unwrap the activities and complete them at your own pace.",
  "Take home your creations and keepsakes.",
];

export const christmasAudience = [
  "Friend groups looking for Christmas plans.",
  "Couples looking for a creative café date.",
  "Solo visitors who enjoy art, games and cosy experiences.",
  "Anyone who wants to do something different this Christmas.",
];
