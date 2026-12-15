"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { christmas } from "@/lib/christmas";

const paper = {
  backgroundImage: "repeating-linear-gradient(0deg, rgba(74,52,44,0.035) 0px, transparent 1px, transparent 4px)",
};

/** Shows the official poster when set, otherwise an envelope and stamp drawn in code. */
export function Poster() {
  if (christmas.posterSrc) {
    return (
      <Image
        src={christmas.posterSrc}
        alt={`${christmas.name} announcement poster`}
        width={1080}
        height={1350}
        className="h-auto w-full rounded-2xl"
      />
    );
  }

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#234436]" style={{ perspective: 900 }}>
      {/* letter rising out of the envelope */}
      <motion.div
        initial={{ y: "28%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-[9%] top-[8%] bottom-[22%] rounded-lg bg-[#F7F0E3] p-5 text-center shadow-xl"
        style={paper}
      >
        <div className="ml-auto w-fit rotate-3 border-2 border-dashed border-[#A51D2D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#A51D2D]">
          23 Dec
          <br />
          Lucknow
        </div>
        <p className="mt-4 font-display text-4xl leading-[0.95] text-[#A51D2D] sm:text-5xl">
          Christmas
          <br />à la Carte
        </p>
        <p className="mt-3 text-sm font-semibold text-[#234436]">{christmas.tagline}</p>
      </motion.div>

      {/* envelope front */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42%] bg-[#A51D2D]"
        style={{ clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)" }}
      />
      {/* velvet ribbon */}
      <div className="absolute inset-x-0 bottom-[9%] h-7 bg-[#7d1420] shadow-md" />
      <p className="absolute inset-x-0 bottom-[9%] flex h-7 items-center justify-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#F7F0E3]">
        The Brew Theory
      </p>
      {/* envelope flap opening */}
      <motion.div
        aria-hidden="true"
        initial={{ rotateX: 0, opacity: 1 }}
        whileInView={{ rotateX: 180, opacity: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="absolute inset-x-0 top-[58%] h-[18%] origin-top bg-[#8b1826]"
        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
      />
    </div>
  );
}
