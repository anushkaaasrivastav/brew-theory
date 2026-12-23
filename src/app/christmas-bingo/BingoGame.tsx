"use client";

/* Photos are local data URLs, so next/image has nothing to optimise. */
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { allChallenges, levels, type Challenge, type ChallengeId } from "@/lib/bingo";
import { Art, Holly } from "./art";
import { findTwin, prepare, type Prepared } from "./image";
import { makeScrapbook } from "./scrapbook";
import { deviceId, eraseEverything, loadPhotos, loadProgress, savePhoto, saveProgress, type Photo } from "./storage";
import s from "./bingo.module.css";

type Screen = "loading" | "cover" | "team" | "play";
type Photos = Partial<Record<ChallengeId, Photo>>;
type Sheet =
  | { kind: "rejected"; challenge: Challenge; image: string; reason: string }
  | { kind: "twin"; challenge: Challenge; twin: Challenge }
  | { kind: "down"; challenge: Challenge; prepared: Prepared; why: "busy" | "offline" | "unavailable"; vouching: boolean }
  | { kind: "unreadable"; challenge: Challenge }
  | { kind: "restart" };

const waiting = [
  "Checking the nice list…",
  "A little Christmas inspection…",
  "Santa is taking a closer look…",
  "Consulting the head elf…",
];

const downCopy = {
  busy: "Santa has a long queue just now. Wait a minute and try again.",
  offline: "We could not reach Santa. Check your signal and try again.",
  unavailable: "Santa has stepped away for a moment. Your photo is safe here.",
};

type Result = { ok: true; approved: boolean; reason: string } | { ok: false; why: "busy" | "offline" | "unavailable" | "invalid" };

/* The server retries Google itself; here we only retry a dropped connection, once. */
async function askSanta(challenge: ChallengeId, image: string): Promise<Result> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch("/api/christmas-bingo/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-bingo-device": deviceId() },
        body: JSON.stringify({ challenge, image }),
        signal: AbortSignal.timeout ? AbortSignal.timeout(32_000) : undefined,
      });
      const data = await response.json().catch(() => null);
      if (response.ok && typeof data?.approved === "boolean") return { ok: true, approved: data.approved, reason: data.reason ?? "" };
      if (response.status === 429) return { ok: false, why: "busy" };
      if (response.status === 400 || response.status === 413) return { ok: false, why: "invalid" };
      return { ok: false, why: "unavailable" };
    } catch (error) {
      if (error instanceof DOMException && error.name === "TimeoutError") break;
      if (attempt === 0) await new Promise((r) => setTimeout(r, 1500));
    }
  }
  return { ok: false, why: "offline" };
}

const levelDone = (photos: Photos, level: number) => levels[level].challenges.every((c) => photos[c.id]);

function celebrate(x: number, y: number, big = false) {
  void confetti({
    particleCount: big ? 130 : 42,
    spread: big ? 100 : 62,
    startVelocity: big ? 42 : 24,
    scalar: big ? 1 : 0.75,
    ticks: big ? 220 : 130,
    origin: { x, y },
    colors: ["#6d1f2d", "#22493a", "#d2a54a", "#fffaf0"],
    disableForReducedMotion: true,
  });
}

function Snow() {
  return (
    <div className={s.snow} aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 47) % 100}%`,
            width: 3 + (i % 4) * 1.5,
            height: 3 + (i % 4) * 1.5,
            animationDuration: `${11 + (i % 7) * 2.5}s`,
            animationDelay: `-${(i * 3.7) % 19}s`,
          }}
        />
      ))}
    </div>
  );
}

function PhotoInput({ label, disabled, onPick }: { label: string; disabled?: boolean; onPick: (file: File) => void }) {
  return (
    <input
      className={s.file}
      type="file"
      accept="image/*"
      aria-label={label}
      disabled={disabled}
      onChange={(event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) onPick(file);
      }}
    />
  );
}

function Tick() {
  return (
    <motion.span className={s.tick} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 320, damping: 15 }}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#24704a" stroke="#fffaf0" strokeWidth="3" />
        <motion.path d="M13 25l8 8 15-17" fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.45 }} />
      </svg>
    </motion.span>
  );
}

function Square({ challenge, index, photo, checking, locked, onPick }: {
  challenge: Challenge;
  index: number;
  photo?: Photo;
  checking?: string;
  locked: boolean;
  onPick: (file: File) => void;
}) {
  const [line, setLine] = useState(index);
  useEffect(() => {
    if (!checking) return;
    const timer = setInterval(() => setLine((n) => n + 1), 1900);
    return () => clearInterval(timer);
  }, [checking]);
  const tilt = [-1.4, 1.1, 0.9, -1.2][index];

  return (
    <motion.li
      id={`square-${challenge.id}`}
      className={s.cell}
      initial={{ opacity: 0, y: 26, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ delay: 0.12 * index, type: "spring", stiffness: 160, damping: 17 }}
      whileTap={photo ? undefined : { scale: 0.96, rotate: 0 }}
    >
      {photo ? (
        <motion.figure className={s.polaroid} initial={{ rotateY: -90, scale: 1.06 }} animate={{ rotateY: 0, scale: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}>
          <span className={s.tape} />
          <img src={photo.src} alt={`Your photo for ${challenge.title}`} />
          <figcaption>{challenge.title}</figcaption>
          {photo.by === "santa" ? <Tick /> : <span className={s.teamMark}>Team checked</span>}
        </motion.figure>
      ) : (
        <label className={`${s.stamp} ${locked ? s.locked : ""}`}>
          <span className={s.stampInner}>
            {checking ? (
              <>
                <span className={s.preview} style={{ backgroundImage: `url(${checking})` }} />
                <motion.span className={s.flake} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <path d="M20 3v34M5 11.500l30 17M35 11.500l-30 17M15 6l5 5 5-5M15 34l5-5 5 5" />
                  </svg>
                </motion.span>
                <span className={s.waiting} role="status">{waiting[line % waiting.length]}</span>
              </>
            ) : (
              <>
                <Art id={challenge.id} className={s.art} />
                <span className={s.title}>{challenge.title}</span>
              </>
            )}
          </span>
          <PhotoInput label={`Add a photo: ${challenge.title}`} disabled={locked} onPick={onPick} />
        </label>
      )}
    </motion.li>
  );
}

function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      before?.focus?.();
    };
  }, []);
  return (
    <motion.div className={s.veil} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.18 } }} onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={s.note} initial={{ y: 60, rotate: 2 }} animate={{ y: 0, rotate: 0 }} exit={{ y: 60, opacity: 0, transition: { duration: 0.18 } }} transition={{ type: "spring", stiffness: 260, damping: 24 }} onClick={(e) => e.stopPropagation()}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function LevelStamp({ level, onDone }: { level: number; onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    celebrate(0.5, 0.55, true);
    const timer = setTimeout(() => done.current(), 4200);
    return () => clearTimeout(timer);
  }, []);
  return (
    <motion.div className={s.veil} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: "none" }}>
      <div className={s.completeCard} role="dialog" aria-modal="true" aria-label="Level complete">
        <motion.div className={s.rubber} initial={{ scale: 2.6, rotate: -26, opacity: 0 }} animate={{ scale: 1, rotate: -9, opacity: 1 }} transition={{ delay: 0.25, type: "spring", stiffness: 420, damping: 22 }}>
          <Holly className={s.rubberHolly} />
          <strong>LEVEL COMPLETE</strong>
          <span>{levels[level].name}</span>
        </motion.div>
        <motion.button autoFocus className={s.primary} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} onClick={onDone}>
          {level === 2 ? "Open your scrapbook" : "Turn the page"}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Scrapbook({ team, photos }: { team: string; photos: Photo[] }) {
  const [keepsake, setKeepsake] = useState<{ file: File; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [note, setNote] = useState("");

  // Built ahead of time: iPhones only allow sharing straight from the tap.
  useEffect(() => {
    let alive = true;
    let url = "";
    setFailed(false);
    makeScrapbook(team, photos)
      .then((blob) => {
        if (!alive) return;
        url = URL.createObjectURL(blob);
        setKeepsake({ file: new File([blob], "a-very-merry-bingo.jpg", { type: "image/jpeg" }), url });
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [team, photos, attempt]);

  useEffect(() => {
    celebrate(0.2, 0.35, true);
    celebrate(0.8, 0.35, true);
  }, []);

  const canShare = keepsake && typeof navigator.canShare === "function" && navigator.canShare({ files: [keepsake.file] });

  async function share() {
    if (!keepsake) return;
    try {
      await navigator.share({ files: [keepsake.file] });
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) setNote("Sharing did not open. Use Download instead.");
    }
  }

  return (
    <motion.section className={s.book} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      <h2>Twelve little moments. One merry evening.</h2>
      <p className={s.thanks}>Thank you for making Christmas a little more memorable with us.</p>
      <p className={s.teamName}>{team}</p>
      <ul className={s.spread}>
        {allChallenges.map((challenge, i) => {
          const photo = photos.find((p) => p.id === challenge.id);
          return (
            <motion.li key={challenge.id} initial={{ opacity: 0, scale: 1.5, rotate: 0 }} animate={{ opacity: 1, scale: 1, rotate: ((i * 7) % 9) - 4 }} transition={{ delay: 0.3 + i * 0.13, type: "spring", stiffness: 200, damping: 18 }}>
              {photo && <img src={photo.src} alt={`Your photo for ${challenge.title}`} />}
              <span>{challenge.title}</span>
            </motion.li>
          );
        })}
      </ul>
      <p className={s.signoff}>Christmas à la Carte<br />December 23, 2026<br />The Brew Theory, @thebrewtheory.co</p>

      {keepsake ? (
        <>
          <div className={s.keepActions}>
            {canShare && <button className={s.primary} onClick={share}>Save or share to Stories</button>}
            <a className={canShare ? s.secondary : s.primary} href={keepsake.url} download={keepsake.file.name} onClick={() => setNote("Saved to your downloads.")}>Download image</a>
          </div>
          <img className={s.story} src={keepsake.url} alt="Your finished scrapbook, sized for Instagram Stories" />
          <p className={s.small}>You can also press and hold the picture to save it.</p>
        </>
      ) : failed ? (
        <button className={s.primary} onClick={() => setAttempt((n) => n + 1)}>Try making the image again</button>
      ) : (
        <p role="status">Pasting your photos into the scrapbook…</p>
      )}
      <p role="status" className={s.small}>{note}</p>
    </motion.section>
  );
}

export default function BingoGame() {
  const [screen, setScreen] = useState<Screen>("loading");
  const [team, setTeam] = useState("");
  const [consent, setConsent] = useState(false);
  const [photos, setPhotos] = useState<Photos>({});
  const [revealed, setRevealed] = useState(0);
  const [checking, setChecking] = useState<{ id: ChallengeId; image: string } | null>(null);
  const [sheet, setSheetState] = useState<Sheet | null>(null);
  const [sheetId, setSheetId] = useState(0);
  const setSheet = useCallback((next: Sheet | null) => {
    if (next) setSheetId((n) => n + 1);
    setSheetState(next);
  }, []);
  const [stamping, setStamping] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const busy = useRef(false);
  const run = useRef(0);

  useEffect(() => {
    const progress = loadProgress();
    loadPhotos()
      .catch(() => {
        setUnsaved(true);
        return [] as Photo[];
      })
      .then((list) => {
        const found: Photos = Object.fromEntries(list.map((p) => [p.id, p]));
        // Never skip past a level whose photos the phone no longer has.
        let allowed = 0;
        while (allowed < levels.length && levelDone(found, allowed)) allowed++;
        setPhotos(found);
        setTeam(progress.team);
        setConsent(progress.started);
        setRevealed(Math.min(progress.revealed, allowed));
        setScreen(progress.started ? "play" : "cover");
      });
  }, []);

  useEffect(() => {
    if (screen === "play") saveProgress({ team: team.trim(), started: true, revealed });
  }, [screen, team, revealed]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen, revealed]);

  const complete = screen === "play" && revealed < levels.length && levelDone(photos, revealed);
  useEffect(() => {
    if (!complete) return;
    const timer = setTimeout(() => setStamping(true), 1500);
    return () => clearTimeout(timer);
  }, [complete]);

  const photoList = useMemo(() => Object.values(photos) as Photo[], [photos]);

  const accept = useCallback((challenge: Challenge, prepared: Prepared, by: Photo["by"]) => {
    const photo: Photo = { id: challenge.id, src: prepared.keep, hash: prepared.hash, look: prepared.look, by };
    setPhotos((current) => ({ ...current, [challenge.id]: photo }));
    savePhoto(photo).catch(() => setUnsaved(true));
    navigator.vibrate?.(40);
    const box = document.getElementById(`square-${challenge.id}`)?.getBoundingClientRect();
    if (box) celebrate((box.left + box.width / 2) / window.innerWidth, (box.top + box.height / 2) / window.innerHeight);
  }, []);

  async function verify(challenge: Challenge, prepared: Prepared) {
    if (busy.current) return;
    busy.current = true;
    const mine = run.current;
    setSheet(null);
    setChecking({ id: challenge.id, image: prepared.send });
    const started = Date.now();
    const result = await askSanta(challenge.id, prepared.send);
    // Let the inspection be seen even when the answer is instant.
    await new Promise((r) => setTimeout(r, Math.max(0, 900 - (Date.now() - started))));
    busy.current = false;
    if (mine !== run.current) return; // the group started over meanwhile
    setChecking(null);
    if (result.ok && result.approved) accept(challenge, prepared, "santa");
    else if (result.ok) setSheet({ kind: "rejected", challenge, image: prepared.send, reason: result.reason });
    else if (result.why === "invalid") setSheet({ kind: "unreadable", challenge });
    else setSheet({ kind: "down", challenge, prepared, why: result.why, vouching: false });
  }

  async function pick(challenge: Challenge, file: File) {
    if (busy.current) return;
    setSheet(null);
    let prepared: Prepared;
    try {
      prepared = await prepare(file);
    } catch {
      setSheet({ kind: "unreadable", challenge });
      return;
    }
    const twin = findTwin(prepared, photoList);
    if (twin) {
      setSheet({ kind: "twin", challenge, twin: allChallenges.find((c) => c.id === twin.id)! });
      return;
    }
    await verify(challenge, prepared);
  }

  async function restart() {
    run.current++;
    busy.current = false;
    await eraseEverything().catch(() => setUnsaved(true));
    setPhotos({});
    setRevealed(0);
    setTeam("");
    setConsent(false);
    setChecking(null);
    setSheet(null);
    setStamping(false);
    setScreen("cover");
  }

  const level = levels[Math.min(revealed, levels.length - 1)];
  const found = level.challenges.filter((c) => photos[c.id]).length;

  const retake = (challenge: Challenge, text = "Retake photo") => (
    <label className={s.primary}>
      {text}
      <PhotoInput label={`${text}: ${challenge.title}`} onPick={(file) => void pick(challenge, file)} />
    </label>
  );

  return (
    <main className={s.page}>
      <Snow />
      <div className={s.sheet}>
        {screen === "cover" && (
          <motion.section className={s.cover} initial="hidden" animate="shown" variants={{ shown: { transition: { staggerChildren: 0.18 } } }}>
            <motion.p className={s.presents} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}>THE BREW THEORY PRESENTS</motion.p>
            <motion.h1 variants={{ hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0 } }}>A Very<br />Merry Bingo</motion.h1>
            <motion.p className={s.tagline} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}>Little moments worth capturing.</motion.p>
            <div className={s.fan}>
              {(["decoration", "coffee", "treat"] as ChallengeId[]).map((id, i) => (
                <motion.span key={id} initial={{ opacity: 0, y: 40, rotate: 0 }} animate={{ opacity: 1, y: i === 1 ? -10 : 6, rotate: (i - 1) * 9 }} transition={{ delay: 0.6 + i * 0.14, type: "spring", stiffness: 160, damping: 14 }}>
                  <Art id={id} />
                </motion.span>
              ))}
            </div>
            <motion.button className={s.primary} onClick={() => setScreen("team")} variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }} whileTap={{ scale: 0.96 }}>Begin the hunt</motion.button>
            <p className={s.small}>For teams of 2 to 5, sharing one phone.</p>
          </motion.section>
        )}

        {screen === "team" && (
          <motion.form className={s.join} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} onSubmit={(e) => { e.preventDefault(); if (team.trim() && consent) setScreen("play"); }}>
            <Holly className={s.holly} />
            <h2>Who is hunting?</h2>
            <p>Three pages of four. Tap a square, take the photo, earn a tick. Finish all twelve to make your scrapbook.</p>
            <label className={s.field}>
              Team name
              <input value={team} onChange={(e) => setTeam(e.target.value)} maxLength={30} autoComplete="off" placeholder="The Jingle Belles" />
            </label>
            <label className={s.consent}>
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>We agree that each photo we add is sent to Google&apos;s Gemini AI to be checked, and that Google may keep it under its own terms. Everyone pictured is happy to be in it.</span>
            </label>
            <p className={s.small}>Your scrapbook photos are saved only on this phone. The Brew Theory keeps no copy.</p>
            <button className={s.primary} disabled={!team.trim() || !consent}>Open the bingo card</button>
          </motion.form>
        )}

        {screen === "play" && revealed < levels.length && (
          <AnimatePresence mode="wait">
            <motion.section key={revealed} className={s.board} initial={{ opacity: 0, x: 70, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -70, rotate: -2 }} transition={{ duration: 0.4 }}>
              <p className={s.teamName}>{team}</p>
              <ol className={s.trail} aria-label={`Level ${revealed + 1} of 3`}>
                {levels.map((l, i) => (
                  <li key={l.name} className={i < revealed ? s.past : i === revealed ? s.now : ""} aria-current={i === revealed ? "step" : undefined}>{i + 1}</li>
                ))}
              </ol>
              <h2>{level.name}</h2>
              <p className={s.levelNote}>{level.note}</p>
              <ul className={s.grid}>
                {level.challenges.map((challenge, i) => (
                  <Square key={challenge.id} challenge={challenge} index={i} photo={photos[challenge.id]} checking={checking?.id === challenge.id ? checking.image : undefined} locked={!!checking} onPick={(file) => void pick(challenge, file)} />
                ))}
              </ul>
              <p className={s.count} aria-live="polite">{found} of 4 moments found</p>
              {complete && !stamping && <button className={s.secondary} onClick={() => setStamping(true)}>Stamp this page</button>}
            </motion.section>
          </AnimatePresence>
        )}

        {screen === "play" && revealed >= levels.length && <Scrapbook team={team} photos={photoList} />}

        {unsaved && screen !== "loading" && (
          <p className={s.warning} role="alert">This browser is not saving your photos. Keep this page open until you have your scrapbook.</p>
        )}
        {screen === "play" && <button className={s.restart} onClick={() => setSheet({ kind: "restart" })}>Start over and delete our photos</button>}
      </div>

      <AnimatePresence>
        {sheet?.kind === "rejected" && (
          <Modal key={`rejected-${sheetId}`} label="Not quite" onClose={() => setSheet(null)}>
            <img className={s.thumb} src={sheet.image} alt="The photo you tried" />
            <h3>Not quite, little elf</h3>
            <p>{sheet.reason}</p>
            <p className={s.hint}>{sheet.challenge.hint}</p>
            {retake(sheet.challenge)}
            <button className={s.link} onClick={() => setSheet(null)}>Back to the card</button>
          </Modal>
        )}
        {sheet?.kind === "twin" && (
          <Modal key={`twin-${sheetId}`} label="Photo already used" onClose={() => setSheet(null)}>
            <h3>We have seen that one</h3>
            <p>This photo is already on your card for “{sheet.twin.title}”. Every square needs its own moment.</p>
            {retake(sheet.challenge, "Take a new photo")}
            <button className={s.link} onClick={() => setSheet(null)}>Back to the card</button>
          </Modal>
        )}
        {sheet?.kind === "unreadable" && (
          <Modal key={`unreadable-${sheetId}`} label="Photo could not be opened" onClose={() => setSheet(null)}>
            <h3>That photo would not open</h3>
            <p>Take a fresh one with your camera, or choose a different picture.</p>
            {retake(sheet.challenge, "Choose another photo")}
            <button className={s.link} onClick={() => setSheet(null)}>Back to the card</button>
          </Modal>
        )}
        {sheet?.kind === "down" && (
          <Modal key={`down-${sheetId}`} label="Santa is away" onClose={() => setSheet(null)}>
            <img className={s.thumb} src={sheet.prepared.send} alt="Your photo waiting to be checked" />
            {sheet.vouching ? (
              <>
                <h3>Team’s honour?</h3>
                <p>Santa has not checked this photo. Add it only if it truly shows: <strong>{sheet.challenge.title.toLowerCase()}</strong>. It will be marked “Team checked”.</p>
                <button className={s.primary} onClick={() => { accept(sheet.challenge, sheet.prepared, "team"); setSheet(null); }}>Yes, it does</button>
                <button className={s.link} onClick={() => setSheet({ ...sheet, vouching: false })}>Go back</button>
              </>
            ) : (
              <>
                <h3>Santa could not look</h3>
                <p>{downCopy[sheet.why]}</p>
                <button className={s.primary} onClick={() => void verify(sheet.challenge, sheet.prepared)}>Try again</button>
                <button className={s.secondary} onClick={() => setSheet({ ...sheet, vouching: true })}>Check it ourselves instead</button>
                <button className={s.link} onClick={() => setSheet(null)}>Back to the card</button>
              </>
            )}
          </Modal>
        )}
        {sheet?.kind === "restart" && (
          <Modal key={`restart-${sheetId}`} label="Start over" onClose={() => setSheet(null)}>
            <h3>Start over?</h3>
            <p>This deletes your team’s photos and progress from this phone. It cannot be undone.</p>
            <button className={s.primary} onClick={() => void restart()}>Delete and start over</button>
            <button className={s.link} onClick={() => setSheet(null)}>Keep playing</button>
          </Modal>
        )}
        {stamping && (
          <LevelStamp key="stamp" level={revealed} onDone={() => { setStamping(false); setRevealed((n) => Math.min(levels.length, n + 1)); }} />
        )}
      </AnimatePresence>
    </main>
  );
}
