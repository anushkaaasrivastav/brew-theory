"use client";

import { useEffect, useRef, useState } from "react";
import { fortunes } from "./fortunes";
import { art as drawings } from "./art";
import Teller from "./Teller";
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

  async function makeCard(): Promise<Blob> {
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1920;
    const c = canvas.getContext("2d");
    if (!c) throw new Error("Canvas unavailable");
    const font = (px: number) => `700 ${px}px ui-rounded, "Chalkboard SE", "Comic Sans MS", "Trebuchet MS", sans-serif`;
    c.fillStyle = "#bfe6d3"; c.fillRect(0,0,1080,1920);
    c.fillStyle = "#ffffff99";
    for (let y=20;y<1920;y+=70) for (let x=(y%140?55:20);x<1080;x+=70) { c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
    for (const top of [0,1870]) { c.save(); c.beginPath(); c.rect(0,top,1080,50); c.clip(); for (let x=-60;x<1140;x+=60) { c.fillStyle = (x/60)%2 ? "#fff3d6" : "#c8243a"; c.beginPath(); c.moveTo(x,top); c.lineTo(x+60,top); c.lineTo(x+110,top+50); c.lineTo(x+50,top+50); c.fill(); } c.restore(); }
    c.shadowColor = "#174d3955"; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = "#fff8ea"; c.fillRect(90,430,900,1030); c.shadowColor = "transparent";
    c.fillStyle = "#7a183012"; c.fillRect(90,773,900,5); c.fillRect(90,1116,900,5);
    c.textAlign = "center"; c.fillStyle = "#7a1830"; c.font = font(76); c.fillText("My Christmas",540,220); c.fillText("fortune for 2027",540,315);
    c.font = font(42); c.fillText(name.trim() ? "Dear "+name.trim()+"," : "Dear you,",540,560,780);
    c.font = font(66);
    const lines: string[] = []; let line = "";
    for (const word of fortune.split(" ")) { const next = line ? line+" "+word : word; if (c.measureText(next).width > 760 && line) { lines.push(line); line = word; } else line = next; }
    lines.push(line);
    lines.forEach((l,i) => c.fillText(l,540,930-(lines.length-1)*45+i*90,780));
    await Promise.all(Object.values(drawings).map((body,i) => new Promise<void>((ok,no) => {
      const img = new Image(); img.onload = () => { c.drawImage(img,95+i*230,1500,200,220); ok(); }; img.onerror = () => no(new Error("Art unavailable"));
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220" viewBox="-50 -58 100 110">${body}</svg>`);
    })));
    c.font = font(34); c.fillText("The Brew Theory × SriArtsByShweta",540,1800,900);
    return new Promise((ok,no) => canvas.toBlob(b => b ? ok(b) : no(new Error("Image unavailable")),"image/png"));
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

  const art = [["durga","Goddess Durga mural","4561180833/handmade-goddess-durga-wall-mural-o"],["clock","Tribal art wall clock","4567847304/trible-heritage-wall-clock-framed-warli"],["mirror","Tribal heritage mirror","4565879777/tribal-heritage-mirror-rustic"]];

  return (
    <div className={styles.scene}>
      <header className={styles.top}><h1>Christmas fortune teller</h1><button onClick={toggleMusic} aria-pressed={music}>{music ? "♫ Music on" : "♪ Music off"}</button></header>
      <main className={styles.inner}>
        {!opened ? <>
          <input className={styles.name} aria-label="Your first name (optional)" placeholder="Your first name (optional)" value={name} maxLength={40} onChange={e=>setName(e.target.value)} />
          <Teller onDone={reveal} />
        </> : <>
          <div className={styles.paper} aria-live="polite">
            <p>{name.trim() ? "Dear "+name.trim()+"," : "Dear you,"}</p>
            <p className={styles.fortune}>{fortune}</p>
            <small>Your Christmas fortune for 2027</small>
          </div>
          <div className={styles.actions}><button onClick={download}>Save my fortune</button><button onClick={share}>Share my fortune</button></div>
          <section className={styles.book}>
            <h2>The Brew Theory × SriArtsByShweta</h2>
            <a className={styles.feature} href="https://www.etsy.com/listing/4644023545/holiday-activity-magazine-printable-pdf" target="_blank" rel="noopener noreferrer"><b>The Merry Little Paper</b><span>A printable Christmas activity magazine for offline fun</span></a>
            <div className={styles.gallery}>{art.map(([img,label,path])=><a key={img} href={"https://www.etsy.com/listing/"+path} target="_blank" rel="noopener noreferrer"><img src={`/sriarts/${img}.webp`} alt={label} loading="lazy"/><span>{label}</span></a>)}</div>
            <a className={styles.cta} href={shop} target="_blank" rel="noopener noreferrer">Explore the Collection</a>
            <a className={styles.follow} href={shop} target="_blank" rel="noopener noreferrer">Follow on Etsy</a>
          </section>
        </>}
        <p role="status">{status}</p>
      </main>
    </div>
  );
}
