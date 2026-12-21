"use client";

import { useEffect, useRef, useState } from "react";
import { fortunes } from "./fortunes";
import styles from "./fortune.module.css";

const storageKey = "tbt-christmas-fortune-2027-v1";
const shop = "https://sriartsbyshweta.etsy.com";
const notes = [60,64,67,72,67,64,62,65,69,74,69,65,59,62,67,71,67,62,60,64,67,72,76,72];

export default function FortunePage() {
  const [index, setIndex] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [name, setName] = useState("");
  const [music, setMusic] = useState(false);
  const [status, setStatus] = useState("");
  const audio = useRef<AudioContext | null>(null);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const fortune = index === null ? "" : fortunes[index];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) {
        const n = Number(saved);
        if (Number.isInteger(n) && n >= 0 && n < fortunes.length) {
          setIndex(n);
          setOpened(true);
          setName(localStorage.getItem(storageKey + "-name") || "");
        }
      }
    } catch { /* storage may be disabled */ }
    return () => {
      if (interval.current !== null) clearInterval(interval.current);
      void audio.current?.close();
    };
  }, []);

  function reveal() {
    if (opened) return;
    const n = index ?? Math.floor(Math.random() * fortunes.length);
    setIndex(n);
    setOpened(true);
    try {
      localStorage.setItem(storageKey, String(n));
      localStorage.setItem(storageKey + "-name", name.trim());
    } catch { setStatus("Your browser does not allow saving this fortune between visits."); }
  }

  async function toggleMusic() {
    if (music) {
      if (interval.current !== null) clearInterval(interval.current);
      interval.current = null;
      await audio.current?.suspend();
      setMusic(false);
      return;
    }
    try {
      const ctx = audio.current ?? new AudioContext();
      audio.current = ctx;
      await ctx.resume();
      let i = 0;
      const play = () => {
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 440 * Math.pow(2, (notes[i++ % notes.length] - 69) / 12);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.075, t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.7);
      };
      play();
      interval.current = setInterval(play, 530);
      setMusic(true);
    } catch { setStatus("Music is unavailable on this device."); }
  }

  function makeCard(): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1350;
      const c = canvas.getContext("2d");
      if (!c) { reject(new Error("Canvas unavailable")); return; }
      c.fillStyle = "#f8efdc"; c.fillRect(0, 0, 1080, 1350);
      let seed = 2027;
      for(let i=0;i<18000;i++){seed=(seed*16807)%2147483647;const x=seed%1080;seed=(seed*16807)%2147483647;c.fillStyle=i%2?"#80613a0b":"#ffffff35";c.fillRect(x,seed%1350,2,2);}
      c.strokeStyle="#a48a60";c.lineWidth=2;
      for(const y of [95,1255]){c.beginPath();c.moveTo(115,y);c.lineTo(965,y);c.stroke();}
      for(const side of [-1,1]){c.save();c.translate(540,940);c.scale(side,1);c.strokeStyle="#355342";c.lineWidth=3;c.beginPath();c.moveTo(0,30);c.quadraticCurveTo(90,-35,190,10);c.stroke();for(let i=0;i<7;i++){const x=25+i*23;const y=-12+Math.pow(i-3,2)*2;c.beginPath();c.moveTo(x,y);c.lineTo(x-10,y-24);c.moveTo(x,y);c.lineTo(x+19,y-15);c.stroke();}c.restore();}
      c.textAlign = "center";
      c.fillStyle = "#355342"; c.font = "32px Georgia"; c.fillText("✦     CHRISTMAS POST     ✦",540,155);
      c.fillStyle = "#76283a"; c.font = "italic 72px Georgia"; c.fillText("A little fortune",540,300);
      c.font = "42px Georgia"; c.fillText("for 2027",540,365);
      c.fillStyle = "#355342"; c.font = "30px Georgia"; c.fillText(name.trim() ? "For " + name.trim() : "Especially for you",540,465,850);
      c.font = "italic 48px Georgia";
      const lines: string[] = []; let line = "";
      for (const word of fortune.split(" ")) {
        const next = line ? line + " " + word : word;
        if (c.measureText(next).width > 820 && line) { lines.push(line); line = word; } else line = next;
      }
      if (line) lines.push(line);
      lines.forEach((l,i) => c.fillText(l,540,690 - (lines.length-1)*31 + i*62));
      c.fillStyle = "#76283a"; c.font = "34px Georgia"; c.fillText("✧",540,1010);
      c.font = "28px Georgia"; c.fillText("The Brew Theory × SriArtsByShweta",540,1130,900);
      c.font = "24px Georgia"; c.fillText("A little Christmas gift, December 2026",540,1190);
      canvas.toBlob(b => b ? resolve(b) : reject(new Error("Image unavailable")), "image/png");
    });
  }

  async function download() {
    try {
      const url = URL.createObjectURL(await makeCard());
      const a = document.createElement("a"); a.href = url; a.download = "my-christmas-fortune-2027.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      setStatus("Your keepsake is ready.");
    } catch { setStatus("Could not create the card. Please try again."); }
  }

  async function share() {
    const text = "My little Christmas fortune for 2027: " + fortune;
    const url = window.location.origin + "/christmas-fortune";
    try {
      if (navigator.share) {
        const file = new File([await makeCard()], "christmas-fortune.png", {type:"image/png"});
        if (navigator.canShare?.({files:[file]})) await navigator.share({files:[file], text, url});
        else await navigator.share({text,url});
      } else {
        await navigator.clipboard.writeText(text + "\n" + url);
        setStatus("Fortune and link copied.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("Sharing is unavailable. You can download your card instead.");
    }
  }

  return (
    <div className={styles.scene}>
      <div className={styles.snow} aria-hidden="true">{Array.from({length:24},(_,i)=><span key={i} style={{left:(i*37%100)+"%",animationDelay:-(i%12)+"s",animationDuration:(9+i%8)+"s"}}>·</span>)}</div>
      <div className={styles.top}><span>THE BREW THEORY · CHRISTMAS POST</span><button type="button" onClick={toggleMusic} aria-pressed={music}>{music ? "♫ Music on" : "♪ Music off"}</button></div>
      <main className={styles.inner}>
        <svg className={styles.botanical} viewBox="0 0 180 75" fill="none" aria-hidden="true"><g stroke="#355342" strokeWidth="1.4" strokeLinecap="round"><path d="M15 60Q90 8 165 60M90 25V65"/>{Array.from({length:9},(_,i)=><path key={i} d={`M${22+i*17} ${52-Math.sin(i*Math.PI/8)*27} l-8 -15 m8 15 l12 -12`}/>)}</g><g fill="#76283a"><circle cx="85" cy="28" r="4"/><circle cx="94" cy="32" r="4"/><circle cx="89" cy="39" r="4"/></g></svg>
        <p className={styles.kicker}>A little gift for the year ahead</p>
        <h1>A Little Christmas Fortune</h1>
        <p className={styles.intro}>Somewhere between the last days of December and the first page of a new year, a little wish is waiting for you.</p>
        {!opened && <label className={styles.name}>Your first name (optional)<input value={name} onChange={e=>setName(e.target.value)} maxLength={40} placeholder="Dear…" autoComplete="given-name" /></label>}
        <div className={styles.envelopeArea}>
          <button type="button" className={styles.envelope + (opened ? " "+styles.open : "")} onClick={reveal} disabled={opened} aria-label="Open your Christmas envelope">
            <span className={styles.letter}>A little something<br/>for 2027</span><span className={styles.fold}/><span className={styles.postmark} aria-hidden="true">NORTH POLE<br/>DEC · 2026</span><span className={styles.flap}/><span className={styles.seal}>❦</span>
          </button>
        </div>
        {!opened && <button className={styles.primary} onClick={reveal}>Open your envelope</button>}
        {opened && <div className={styles.reveal}>
          <div ref={card} className={styles.card} aria-live="polite">
            <span className={styles.kicker}>✦ Christmas fortune · 2027 ✦</span>
            <p className={styles.dedication}>{name.trim() ? "Dear "+name.trim()+"," : "Dear you,"}</p>
            <p className={styles.fortune}>{fortune}</p>
            <span className={styles.ornament} aria-hidden="true">❦</span>
            <small>The Brew Theory × SriArtsByShweta</small>
          </div>
          <div className={styles.actions}><button className={styles.primary} onClick={download}>Save your keepsake</button><button className={styles.secondary} onClick={share}>Share a little magic</button></div>
          <p className={styles.hint}>Of all the little messages, this one found you.</p>
          <section className={styles.collection}>
            <p className={styles.kicker}>A creative Christmas collaboration</p>
            <h2>The Art of Little Things</h2>
            <p>The Brew Theory × SriArtsByShweta — a meeting of thoughtful details, traditional motifs and art for the everyday.</p>
            <a className={styles.primary} href={shop} target="_blank" rel="noopener noreferrer">Explore the collection ↗</a>
            <a className={styles.follow} href={shop} target="_blank" rel="noopener noreferrer">Follow on Etsy</a>
          </section>
        </div>}
        <p role="status" className={styles.hint}>{status}</p>
        <p className={styles.signoff}>With warmth, always. · December 2026</p>
      </main>
    </div>
  );
}
