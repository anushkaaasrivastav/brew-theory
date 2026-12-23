import { allChallenges } from "@/lib/bingo";
import { holly } from "./art";
import type { Photo } from "./storage";

/* The keepsake: laid out on a 1080x1920 page, exported at 1440x2560 for Instagram Stories. */

const SERIF = '"Cormorant Garamond", Georgia, serif';
const HAND = '"Caveat", cursive';
const IVORY = "#f6eedb";
const WINE = "#6d1f2d";
const PINE = "#22493a";

function load(src: string) {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
}

function fit(c: CanvasRenderingContext2D, text: string, font: (px: number) => string, size: number, width: number) {
  c.font = font(size);
  while (size > 18 && c.measureText(text).width > width) c.font = font((size -= 2));
}

export async function makeScrapbook(team: string, photos: Photo[]): Promise<Blob> {
  await Promise.all(
    [`600 60px ${SERIF}`, `500 30px ${SERIF}`, `italic 500 30px ${SERIF}`, `600 40px ${HAND}`].map((f) =>
      document.fonts.load(f, "Aaà"),
    ),
  ).catch(() => undefined);

  const canvas = document.createElement("canvas");
  canvas.width = 1440;
  canvas.height = 2560;
  const c = canvas.getContext("2d");
  if (!c) throw new Error("canvas");
  c.scale(4 / 3, 4 / 3);

  c.fillStyle = IVORY;
  c.fillRect(0, 0, 1080, 1920);
  // Paper grain from a fixed sequence, so the page looks the same every time.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = random() > 0.5 ? "rgba(120,88,50,.09)" : "rgba(255,255,255,.5)";
    c.fillRect(random() * 1080, random() * 1920, 2, 2);
  }
  c.strokeStyle = WINE;
  c.lineWidth = 3;
  c.strokeRect(28, 28, 1024, 1864);
  c.lineWidth = 1;
  c.strokeRect(40, 40, 1000, 1840);

  const sprig = await load(
    "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="264" viewBox="0 0 120 88">${holly}</svg>`),
  );
  c.drawImage(sprig, 56, 56, 124, 91);
  c.save();
  c.translate(1024, 56);
  c.scale(-1, 1);
  c.drawImage(sprig, 0, 0, 124, 91);
  c.restore();

  c.textAlign = "center";
  c.fillStyle = PINE;
  c.font = `500 30px ${SERIF}`;
  c.fillText("The Brew Theory presents", 540, 96);
  c.fillStyle = WINE;
  fit(c, "A Very Merry Bingo", (px) => `600 ${px}px ${SERIF}`, 90, 740);
  c.fillText("A Very Merry Bingo", 540, 188);
  c.fillStyle = PINE;
  c.font = `italic 500 34px ${SERIF}`;
  c.fillText("Christmas à la Carte, December 23, 2026", 540, 244);
  c.fillStyle = WINE;
  fit(c, team, (px) => `600 ${px}px ${HAND}`, 64, 900);
  c.fillText(team, 540, 326);

  const tilts = [-2.2, 1.4, -1, 1.8, -1.6, 2.1, 1.1, -1.9, 1.5, -1.3, 2, -1.7];
  for (let i = 0; i < allChallenges.length; i++) {
    const challenge = allChallenges[i];
    const photo = photos.find((p) => p.id === challenge.id);
    if (!photo) throw new Error("missing photo");
    const img = await load(photo.src);
    c.save();
    c.translate(206 + (i % 3) * 334, 525 + Math.floor(i / 3) * 328);
    c.rotate((tilts[i] * Math.PI) / 180);
    c.shadowColor = "rgba(60,35,20,.28)";
    c.shadowBlur = 20;
    c.shadowOffsetY = 9;
    c.fillStyle = "#fffdf7";
    c.fillRect(-148, -158, 296, 316);
    c.shadowColor = "transparent";
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    c.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, -133, -143, 266, 250);
    c.fillStyle = "#33261f";
    fit(c, challenge.title, (px) => `600 ${px}px ${HAND}`, 32, 272);
    c.fillText(challenge.title, 0, 141);
    if (photo.by === "team") {
      c.fillStyle = "rgba(255,253,247,.9)";
      c.fillRect(-133, 77, 126, 30);
      c.fillStyle = WINE;
      c.font = `italic 500 21px ${SERIF}`;
      c.fillText("team checked", -70, 99);
    }
    c.fillStyle = i % 2 ? "rgba(109,31,45,.5)" : "rgba(34,73,58,.5)";
    c.rotate(((i % 2 ? 5 : -6) * Math.PI) / 180);
    c.fillRect(-52, -175, 104, 32);
    c.restore();
  }

  c.fillStyle = WINE;
  c.font = `600 48px ${SERIF}`;
  c.fillText("Twelve little moments. One merry evening.", 540, 1738);
  c.fillStyle = PINE;
  c.font = `italic 500 30px ${SERIF}`;
  c.fillText("Thank you for making Christmas a little more memorable with us.", 540, 1786);
  c.font = `600 34px ${SERIF}`;
  c.fillText("The Brew Theory   @thebrewtheory.co", 540, 1848);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("export"))), "image/jpeg", 0.93),
  );
}
