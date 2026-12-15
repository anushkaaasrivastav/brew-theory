import Link from "next/link";
import { christmas } from "@/lib/christmas";

export const redButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#A51D2D] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#F7F0E3] shadow-[0_8px_22px_rgba(165,29,45,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#234436] disabled:opacity-70";

export function ExploreButton() {
  return (
    <Link href={christmas.path} className={redButton}>
      Explore Experience <span aria-hidden="true">→</span>
    </Link>
  );
}
