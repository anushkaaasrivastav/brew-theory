import type { ChallengeId } from "@/lib/bingo";

/*
 * Hand-drawn illustrations on a 120x120 grid. Each has loose watercolour washes
 * sitting slightly off an ink line, like a printed activity card.
 */
const INK = "#33261f";
const RED = "#a3343c";
const GREEN = "#3f6b4f";
const GOLD = "#d2a54a";
const SKIN = "#e3b79a";
const CREAM = "#fbf3df";

const ink = (d: string, width = 2.2) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const wash = (d: string, fill: string, opacity = 0.85) => `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`;

export const art: Record<ChallengeId, string> = {
  car:
    wash("M17 80c0-14 6-18 17-20l11-17c3-4 7-5 14-5h13c8 0 13 3 17 10l7 12c11 2 14 7 13 20z", RED) +
    ink("M15 79c-2-13 4-19 17-21l11-18c3-4 8-5 15-5h13c9 0 14 4 18 11l6 11c11 2 15 8 13 22h-9M36 79h44M15 79h9") +
    wash("M46 44l-8 13h21V42zM64 42v15h24l-8-13z", CREAM, 1) + ink("M45 43l-8 14h22V42zM65 42v15h24l-8-14z", 1.8) +
    ink("M30 68c3-1 6-1 8 0M90 68h9") +
    `<g fill="${CREAM}" stroke="${INK}" stroke-width="2.4"><circle cx="31" cy="82" r="10"/><circle cx="88" cy="82" r="10"/><circle cx="31" cy="82" r="3"/><circle cx="88" cy="82" r="3"/></g>` +
    ink("M62 34c-6-9-1-15 5-9 6-7 11 0 3 8M46 24l20 2 21-3", 1.6) + ink("M8 96c30 2 72-1 104 1", 1.6),
  greenery:
    wash("M42 78h40l-6 30H48z", RED) + ink("M39 76h44v7H39zM43 83l6 25h24l6-25") +
    wash("M62 76C40 68 24 52 26 34c20 2 34 18 36 42z", GREEN) +
    wash("M63 70c-6-28 2-48 15-58 12 18 7 44-15 58z", GREEN, 0.7) +
    wash("M65 76c6-20 20-30 34-28-3 18-16 28-34 28z", GREEN) +
    ink("M61 76C40 68 24 52 25 33c20 2 35 19 36 43zM61 70c-7-28 1-48 15-59 12 18 8 45-15 59zM63 76c6-20 20-31 35-29-3 19-17 29-35 29z") +
    ink("M34 42c12 9 20 20 27 33M75 25c-5 14-10 30-13 48M89 54c-9 5-18 12-25 21", 1.4),
  coffee:
    wash("M27 52h58c2 30-10 46-29 46S25 82 27 52z", GREEN) +
    ink("M25 50h58c2 30-10 46-29 46S23 80 25 50zM82 60c18-4 19 22-5 23") +
    wash("M30 51c12 6 36 6 48 0-12-6-36-6-48 0z", "#7a4e33", 0.9) + ink("M25 50c10 9 48 9 58 0", 1.8) +
    ink("M41 38c-8-9 8-13 0-24M55 40c-7-8 7-12 1-22M69 38c-6-7 6-11 0-19", 1.8) +
    ink("M16 101c20 9 58 9 76 0") + ink("M44 70c4-6 9-1 10 3 1-4 7-9 11-3 3 7-8 13-11 15-4-3-13-8-10-15z", 1.7),
  light:
    `<circle cx="60" cy="52" r="38" fill="${GOLD}" opacity=".2"/>` +
    wash("M61 18c-20 0-33 15-31 32 2 14 14 18 16 31h28c2-13 16-18 17-32 1-17-11-31-30-31z", GOLD) +
    ink("M60 17c-20 0-33 15-31 32 2 14 14 19 16 32h28c2-13 16-19 17-33 1-17-11-31-30-31z") +
    ink("M46 81h28M47 89h26M49 96h22M54 103h12") + ink("M50 62l5-12 5 12 5-12 5 12M54 63l3 18M66 63l-3 18", 1.6) +
    ink("M14 50H5M106 50h9M24 17l-6-7M96 17l6-7M60 8V2M22 82l-7 5M98 82l7 5", 2),
  red:
    wash("M26 52h68v54H26z", RED) + wash("M21 38h80v17H21z", RED) +
    ink("M24 52v53c23 2 49 2 72 0V52M19 38h82v15H19z") +
    wash("M53 38h16v67H53z", GOLD) + ink("M53 38v67M68 38v67", 1.8) +
    wash("M60 36C44 36 30 27 35 18s21 1 25 18c4-17 20-27 25-18s-9 18-25 18z", GOLD) +
    ink("M60 36C44 36 30 27 35 18s21 1 25 18c4-17 20-27 25-18s-9 18-25 18zM58 37l-9 9M62 37l10 10") +
    ink("M33 66v12M33 85v4", 1.6),
  round:
    `<circle cx="63" cy="68" r="37" fill="${GREEN}" opacity=".85"/>` +
    `<circle cx="60" cy="66" r="37" fill="none" stroke="${INK}" stroke-width="2.3"/>` +
    wash("M50 20h20v12H50z", GOLD) + ink("M50 21h20v11H50zM54 26h.5M60 26h.5M66 26h.5M60 21c-8-6-5-15 1-14s6 8 0 14M60 8V2") +
    ink("M24 58c20 9 53 9 72 0M24 76c20 9 53 9 72 0", 1.6) +
    wash("M60 58l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z", CREAM, 1) + ink("M37 47c4-7 10-11 17-12", 3),
  reflection:
    wash("M60 12c22 0 35 16 35 36S81 86 60 86 27 68 27 48s11-36 33-36z", GOLD) +
    ink("M60 10c22 0 35 17 35 38S81 88 60 88 25 70 25 48s13-38 35-38z") +
    wash("M60 19c17 0 27 12 27 29S76 79 60 79 34 66 34 49s9-30 26-30z", "#bdd0d2", 1) +
    ink("M60 19c17 0 27 12 27 29S76 79 60 79 33 66 33 48s10-29 27-29z", 1.6) +
    ink("M55 88l-3 18h16l-3-18M43 108c10 3 24 3 34 0") +
    `<path d="M43 46l18-18M45 61l29-29M67 68l11-11" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  wood:
    wash("M20 52c-1-14 80-15 81 0v40c-3 14-79 14-81 0z", "#a8744a") +
    wash("M20 52c0-15 80-15 80 0s-80 15-80 0z", "#e0bd8c", 1) +
    ink("M19 51c0-16 82-16 82 0s-82 16-82 0zM19 51v41c4 15 77 15 82 0V51") +
    ink("M34 51c2-8 50-8 52 0s-48 8-50 1M47 51c3-4 24-4 26 0s-19 4-20 1", 1.5) +
    ink("M32 70v22M44 76v12M76 72v24M89 68v14", 1.5) + ink("M101 72c6-2 8-6 8-12", 2) +
    wash("M108 61c-10-4-9-14-6-18 8 2 12 9 6 18z", GREEN) + ink("M108 61c-10-4-9-14-6-18 8 2 12 9 6 18z", 1.7),
  decoration:
    wash("M61 14 40 46h9L30 72h13L22 98h78L79 72h12L72 46h9z", GREEN) +
    ink("M60 13 39 46h10L28 72h14L20 97c26 4 56 4 80 0L78 72h14L71 46h10z") +
    wash("M53 100h16v11H53z", "#8a5a3b") + ink("M53 99v12h15V99") +
    wash("M60 2l4 8 9 1-6 6 1 9-8-4-8 4 2-9-7-6 9-1z", GOLD, 1) + ink("M60 2l4 8 9 1-6 6 1 9-8-4-8 4 2-9-7-6 9-1z", 1.6) +
    ink("M45 47c10 8 23 5 30-2M36 73c15 13 37 9 49-4", 1.5) +
    `<g fill="${RED}" stroke="${INK}" stroke-width="1.5"><circle cx="50" cy="39" r="4"/><circle cx="68" cy="60" r="5"/><circle cx="44" cy="67" r="4"/><circle cx="58" cy="86" r="5"/><circle cx="80" cy="88" r="4"/></g>`,
  heart:
    wash("M60 41C48 18 17 25 22 50c4 19 26 34 38 45 13-11 34-26 38-45 5-26-27-32-38-9z", RED, 0.3) +
    wash("M12 112c-4-24 2-45 8-63 3-7 12-5 10 3l-2 17c2-18 8-36 20-40 9-3 13 6 10 12-4 4-12 7-13 16 7-5 13 2 9 8l-9 15c9-4 14 3 9 9l-12 23z", SKIN, 1) +
    wash("M108 112c4-24-2-45-8-63-3-7-12-5-10 3l2 17c-2-18-8-36-20-40-9-3-13 6-10 12 4 4 12 7 13 16-7-5-13 2-9 8l9 15c-9-4-14 3-9 9l12 23z", SKIN, 1) +
    ink("M12 112c-4-24 2-45 8-63 3-7 12-5 10 3l-2 17c2-18 8-36 20-40 9-3 13 6 10 12-4 4-12 7-13 16M45 57c7-5 13 2 9 8l-9 15c9-4 14 3 9 9l-12 23") +
    ink("M108 112c4-24-2-45-8-63-3-7-12-5-10 3l2 17c-2-18-8-36-20-40-9-3-13 6-10 12 4 4 12 7 13 16M75 57c-7-5-13 2-9 8l9 15c-9-4-14 3-9 9l12 23") +
    ink("M60 17V6M45 19l-6-8M75 19l6-8", 1.8),
  treat:
    wash("M30 66h62l-9 40H39z", GOLD) + ink("M28 66h64l-9 40H37zM42 70l5 32M55 70l2 33M68 70l-2 33M80 70l-6 32", 1.9) +
    wash("M27 68c-6-11 4-18 13-17-3-12 9-19 19-15 5-11 25-7 23 6 12-2 19 16 8 26-14 7-49 8-63 0z", "#e7a3a3", 1) +
    ink("M27 68c-6-11 4-18 13-17-3-12 9-19 19-15 5-11 25-7 23 6 12-2 19 16 8 26-14 7-49 8-63 0z") +
    `<circle cx="64" cy="22" r="9" fill="${RED}" stroke="${INK}" stroke-width="2"/>` + ink("M65 13c1-7 6-10 12-9M45 55l4-3M58 48l1-5M74 52l4 3M62 63l5-1M41 65l4 1", 2),
  selfie:
    wash("M14 100c0-22 10-31 22-31s22 9 22 31z", GREEN) + wash("M62 100c0-22 10-31 22-31s22 9 22 31z", RED) +
    wash("M42 108c0-24 8-34 19-34s19 10 19 34z", GOLD) +
    `<g fill="${SKIN}" stroke="${INK}" stroke-width="2.1"><circle cx="35" cy="52" r="15"/><circle cx="85" cy="52" r="15"/><circle cx="60" cy="59" r="16"/></g>` +
    ink("M14 100c0-22 10-31 22-31 4 0 9 1 12 4M106 100c0-22-10-31-22-31-4 0-9 1-12 4M42 108c0-24 8-34 19-34s19 10 19 34") +
    ink("M29 50h.5M40 50h.5M29 58c3 3 7 3 10 0M80 50h.5M91 50h.5M80 58c3 3 7 3 10 0M54 57h.5M66 57h.5M54 65c3 5 10 5 13 0", 2.3) +
    wash("M19 43c2-22 30-22 33-1z", RED, 1) + ink("M19 43c2-22 30-22 33-1zM34 27c6-8 14-7 17 0", 1.8) +
    `<circle cx="52" cy="28" r="4" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/>` + ink("M95 18v10M90 23h10M66 17v6M63 20h6", 1.8),
};

export function Art({ id, className }: { id: ChallengeId; className?: string }) {
  return <svg viewBox="0 0 120 120" className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[id] }} />;
}

/** A holly sprig, used in corners here and on the keepsake image. */
export const holly =
  wash("M58 62C38 66 20 58 8 40c10 2 12-2 14-8 6 6 10 4 13-2 3 8 8 8 14 6-1 10 3 16 9 26z", GREEN, 1) +
  wash("M62 62c20 4 38-4 50-22-10 2-12-2-14-8-6 6-10 4-13-2-3 8-8 8-14 6 1 10-3 16-9 26z", GREEN, 1) +
  ink("M58 62C38 66 20 58 8 40c10 2 12-2 14-8 6 6 10 4 13-2 3 8 8 8 14 6-1 10 3 16 9 26zM62 62c20 4 38-4 50-22-10 2-12-2-14-8-6 6-10 4-13-2-3 8-8 8-14 6 1 10-3 16-9 26z", 1.6) +
  ink("M58 62C45 55 33 49 20 42M62 62c13-7 25-13 38-20", 1.2) +
  `<g fill="${RED}" stroke="${INK}" stroke-width="1.4"><circle cx="55" cy="64" r="7"/><circle cx="67" cy="62" r="7"/><circle cx="61" cy="74" r="7"/></g>`;

export function Holly({ className }: { className?: string }) {
  return <svg viewBox="0 0 120 88" className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: holly }} />;
}
