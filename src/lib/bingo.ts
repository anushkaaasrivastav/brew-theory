/** The twelve challenges, shared by the game and the verification route. */
export type ChallengeId =
  | "car" | "greenery" | "coffee" | "light"
  | "red" | "round" | "reflection" | "wood"
  | "decoration" | "heart" | "treat" | "selfie";

export type Challenge = {
  id: ChallengeId;
  title: string;
  /** Shown to players when a photo is turned down. */
  hint: string;
  /** What the photo checker should accept. */
  accept: string;
};

export const levels: { name: string; note: string; challenges: Challenge[] }[] = [
  {
    name: "Look Around",
    note: "Four small things, hiding in plain sight.",
    challenges: [
      { id: "car", title: "A car", hint: "Peek outside. Any car will do, even a toy one.", accept: "A car or part of a car that is clearly recognisable as one, including a toy or model car. Not only a two-wheeler, auto-rickshaw, bus or lorry." },
      { id: "greenery", title: "Greenery", hint: "Find something leafy: a plant, a tree, a garland.", accept: "Real or decorative plants, leaves, trees, grass, a wreath or green foliage garland. Something that is merely coloured green does not count." },
      { id: "coffee", title: "A coffee cup", hint: "Borrow one from your table. A mug or takeaway cup counts.", accept: "Any coffee cup, mug or takeaway cup, full or empty. A plain drinking glass counts only if it visibly holds coffee." },
      { id: "light", title: "A light", hint: "A lamp, a bulb, fairy lights or a candle flame.", accept: "Any visible light source: lamp, bulb, fairy lights, lantern, lit candle, neon sign or tube light." },
    ],
  },
  {
    name: "Little Details",
    note: "Slow down and look a little closer.",
    challenges: [
      { id: "red", title: "Something red", hint: "Make the red thing the star of your photo.", accept: "A clearly red (including maroon or crimson) object that is a noticeable subject of the photo." },
      { id: "round", title: "Something round", hint: "Plates, baubles, buttons, clocks. Fill the frame with a circle.", accept: "An object that is clearly circular or spherical and a noticeable subject of the photo." },
      { id: "reflection", title: "A reflection", hint: "Try a mirror, a window, a spoon or a shiny bauble.", accept: "A visible reflection in a mirror, window, water, metal, glass, screen or any shiny surface." },
      { id: "wood", title: "Something wooden", hint: "A table, a chair, a frame. Look for the grain.", accept: "An object that visibly appears to be wood or wood-finished." },
    ],
  },
  {
    name: "Making Memories",
    note: "The part you will want to keep.",
    challenges: [
      { id: "decoration", title: "A festive decoration", hint: "Look for a tree, bauble, star, wreath, stocking or garland.", accept: "A Christmas or festive decoration: tree, ornament, star, wreath, stocking, garland, festive lights, Santa hat or decorated display." },
      { id: "heart", title: "A heart made with hands", hint: "Join fingers and thumbs into a heart, and keep your hands in frame.", accept: "One or more hands forming a heart shape, including two people's hands together or a finger heart. A drawn or printed heart does not count." },
      { id: "treat", title: "A delicious treat", hint: "Cake, cookies, something sweet or a tasty plate.", accept: "Appetising food or a treat drink: dessert, cake, pastry, chocolate, snack, meal, hot chocolate or a shake." },
      { id: "selfie", title: "A group selfie", hint: "Squeeze in together. At least two faces, please.", accept: "A posed or selfie-style photo with at least two real people visible. It need not be provably taken by one of them. One person alone does not count." },
    ],
  },
];

export const allChallenges: Challenge[] = levels.flatMap((l) => l.challenges);
