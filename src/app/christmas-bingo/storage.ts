import type { ChallengeId } from "@/lib/bingo";

/* Photos live in IndexedDB; the small progress record lives in localStorage. Both stay on the phone. */

export type Photo = {
  id: ChallengeId;
  src: string;
  hash: string;
  look: string;
  /** "santa" passed the photo check; "team" was vouched for by the players while it was down. */
  by: "santa" | "team";
};

export type Progress = { team: string; started: boolean; revealed: number };

const DB = "tbt-merry-bingo-2026";
const STORE = "photos";
const KEY = "tbt-merry-bingo-2026";
const DEVICE = "tbt-merry-bingo-device";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("blocked"));
  });
}

async function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const request = work(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(request.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export const loadPhotos = () => run<Photo[]>("readonly", (s) => s.getAll() as IDBRequest<Photo[]>);
export const savePhoto = (photo: Photo) => run("readwrite", (s) => s.put(photo));

export function loadProgress(): Progress {
  const empty = { team: "", started: false, revealed: 0 };
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* private browsing: the game still works until the page closes */
  }
}

export async function eraseEverything() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem("brew-bingo-2026"); // the first version's photos
  } catch { /* nothing stored */ }
  await run("readwrite", (s) => s.clear());
}

/** A random label so one phone can be rate-limited without affecting others on the same Wi-Fi. */
export function deviceId() {
  const fresh = Math.random().toString(36).slice(2) + Date.now().toString(36);
  try {
    const saved = localStorage.getItem(DEVICE);
    if (saved) return saved;
    localStorage.setItem(DEVICE, fresh);
  } catch { /* not persisted */ }
  return fresh;
}
