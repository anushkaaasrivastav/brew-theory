import type { Photo } from "./storage";

export type Prepared = { keep: string; send: string; hash: string; look: string };

function draw(img: HTMLImageElement, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

function jpeg(img: HTMLImageElement, max: number, quality: number) {
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = draw(img, Math.max(1, Math.round(img.naturalWidth * scale)), Math.max(1, Math.round(img.naturalHeight * scale)));
  return canvas.toDataURL("image/jpeg", quality);
}

/** 64-bit "difference hash": stays almost the same when a photo is resized or re-saved. */
function lookOf(img: HTMLImageElement) {
  // Shrink to 144x128 first, then average 16x16 blocks ourselves: browsers alias badly in one big step.
  const data = draw(img, 144, 128).getContext("2d")!.getImageData(0, 0, 144, 128).data;
  const block = (col: number, row: number) => {
    let sum = 0;
    for (let y = row * 16; y < row * 16 + 16; y++) {
      for (let i = (y * 144 + col * 16) * 4, end = i + 64; i < end; i += 4) {
        sum += data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
      }
    }
    return sum;
  };
  let bits = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += block(x, y) > block(x + 1, y) ? "1" : "0";
  return bits;
}

async function sha(text: string) {
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return `${text.length}-${h >>> 0}`;
}

export async function prepare(file: File): Promise<Prepared> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const keep = jpeg(img, 1280, 0.82);
    return { keep, send: jpeg(img, 768, 0.74), hash: await sha(keep), look: lookOf(img) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function findTwin(next: Prepared, photos: Photo[]) {
  return photos.find((p) => {
    if (p.hash === next.hash) return true;
    const ones = next.look.split("1").length - 1;
    if (ones < 8 || ones > 56) return false; // near-plain pictures all look alike to this test
    let differences = 0;
    for (let i = 0; i < 64; i++) if (p.look[i] !== next.look[i]) differences++;
    return differences <= 4;
  });
}
