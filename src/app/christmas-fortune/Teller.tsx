"use client";
import { useEffect, useRef, useState } from "react";
import { art } from "./art";
import s from "./fortune.module.css";

type V = [number, number, number];
const picks: [string, number, string, number, number][] = [["Santa",5,"#fff3d6",-1,1],["Present",7,"#f8b9c6",1,1],["Stocking",8,"#f8b9c6",-1,-1],["Tree",4,"#fff3d6",1,-1]];
const T = .36, cos = Math.cos(T), sin = Math.sin(T);
const P = ([x,y,z]: V) => [x*150, -(y*cos + z*sin)*150] as const;
const depth = (v: V[]) => v.reduce((a,[,y,z]) => a + z*cos - y*sin, 0) / v.length;

export default function Teller({ onDone }: { onDone: () => void }) {
  const [g, setG] = useState({ x: .03, y: .03 });
  const now = useRef(g);
  const frame = useRef(0);
  const alive = useRef(true);
  const [state, setState] = useState<"pic"|"busy"|"num">("pic");
  const [num, setNum] = useState(0);
  useEffect(() => { alive.current = true; return () => { alive.current = false; cancelAnimationFrame(frame.current); }; }, []);

  const move = (x: number, y: number) => new Promise<void>(done => {
    const from = now.current, t0 = performance.now();
    const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 300;
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k*k*(3 - 2*k);
      now.current = { x: from.x + (x - from.x)*e, y: from.y + (y - from.y)*e };
      setG(now.current);
      if (k < 1) frame.current = requestAnimationFrame(step); else done();
    };
    frame.current = requestAnimationFrame(step);
  });

  async function play(count: number) {
    setState("busy");
    for (let i = 0; i < count && alive.current; i++) {
      await move(i % 2 ? .46 : .03, i % 2 ? .03 : .46);
      if (i < count - 1) await move(.03, .03);
    }
    setState("num");
  }
  async function choose(n: number) {
    if (state !== "num" || num) return;
    setNum(n); await new Promise(r => setTimeout(r, 1700)); if (alive.current) onDone();
  }

  const vertical = g.y >= g.x;
  const faces: { z: number; el: React.ReactNode }[] = [];
  picks.forEach(([label, count, color, sx, sy]) => {
    const apex: V = [sx*(g.x + .02*g.y), sy*(g.y + .02*g.x), .9];
    const mx: V = [sx, 0, .22], my: V = [0, sy, .22], k: V = [sx*.86, sy*.86, 0], c: V = [0,0,0];
    const pts = (v: V[]) => v.map(p => P(p).join(",")).join(" ");
    const outer = [apex, mx, k, my];
    const mid = P([(apex[0] + k[0] + mx[0] + my[0])/4, (apex[1] + k[1] + mx[1] + my[1])/4, .36]);
    faces.push({ z: depth(outer), el: <g key={label} role="button" tabIndex={state === "pic" ? 0 : -1} aria-label={label} aria-disabled={state !== "pic"}
      onClick={() => state === "pic" && play(count)} onKeyDown={e => { if (state === "pic" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); play(count); } }}>
      <polygon points={pts([apex,mx,k])} fill={color}/><polygon points={pts([apex,k,my])} fill={color}/><polygon points={pts([apex,k,my])} fill="#7a1830" opacity=".08"/>
      <polygon points={pts(outer)} fill="url(#dots)" stroke="#a8505f" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d={"M" + P(apex) + "L" + P(k)} stroke="#a8505f" opacity=".35"/>
      <g transform={`translate(${mid}) scale(.8)`} dangerouslySetInnerHTML={{ __html: art[label] + `<text y="58" text-anchor="middle" font-size="15" font-weight="700" fill="#7a1830">${label}</text>` }}/>
    </g> });
    ([[mx, 0], [my, 1]] as [V, number][]).forEach(([m, side]) => {
      const n = side ? (sy > 0 ? (sx < 0 ? 3 : 4) : (sx < 0 ? 7 : 8)) : (sy > 0 ? (sx < 0 ? 1 : 2) : (sx < 0 ? 5 : 6));
      const tri = [apex, c, m];
      const at = P([(apex[0]+c[0]+m[0])/3, (apex[1]+c[1]+m[1])/3, (apex[2]+c[2]+m[2])/3]);
      const open = state === "num" && (side === 0) === vertical;
      faces.push({ z: depth(tri), el: <g key={"n"+n}>
        <polygon points={pts(tri)} fill={num === n ? "#ffc43d" : (n % 2 ? "#c8243a" : "#2f7d5b")} stroke="#fff3d6" strokeWidth="1.5"/>
        {open && <g role="button" tabIndex={0} aria-label={"Number " + n} onClick={() => choose(n)} onKeyDown={e => e.key === "Enter" && choose(n)}>
          <circle cx={at[0]} cy={at[1]} r="17" fill="#fff8ea"/><text x={at[0]} y={at[1]+7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#7a1830">{n}</text></g>}
      </g> });
    });
  });
  faces.sort((a,b) => a.z - b.z);

  return <div className={s.game}>
    <p className={s.say} aria-live="polite">{num ? "Unfolding number " + num + "…" : state === "num" ? "Now pick a number" : state === "busy" ? "Snip, snap, open, shut…" : "Pick a picture"}</p>
    <svg className={s.teller} viewBox="-175 -200 350 360">
      <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2" fill="#fff" opacity=".8"/></pattern></defs>
      <ellipse cy="110" rx="140" ry="30" fill="#174d39" opacity=".18"/>
      {faces.map(f => f.el)}
    </svg>
  </div>;
}
