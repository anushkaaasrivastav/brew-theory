import type { Metadata } from "next";
import { Gamepad2, Gift, Mail, Paintbrush, Search, Users } from "lucide-react";
import { Reveal } from "@/components/ui";
import { Poster } from "@/components/christmas/Poster";
import { Registration } from "@/components/christmas/Registration";
import { christmas, christmasAbout, christmasActivities, christmasAudience, christmasSteps } from "@/lib/christmas";

export const metadata: Metadata = {
  title: "Christmas à la Carte, 23 December, Lucknow",
  description: christmas.shortDescription,
  alternates: { canonical: "https://brew-theory-vert.vercel.app/events/christmas-a-la-carte" },
};

const icons = { paint: Paintbrush, search: Search, friends: Users, mail: Mail, game: Gamepad2, gift: Gift };
const heading = "font-display text-3xl text-[#234436] md:text-5xl";

export default function ChristmasPage() {
  const details = [
    ["Date", christmas.date],
    ["Venue", christmas.venue],
    ["Timings", christmas.timings],
    ["Group pass", christmas.price],
    ["Duration", christmas.duration],
    ["Format", christmas.format],
    ...(christmas.groupSizeLimit ? [["Group size", `${christmas.groupSizeMin}–${christmas.groupSizeLimit} people`]] : []),
    ["Organised by", christmas.organiser],
    ...(christmas.capacity ? [["Capacity", `${christmas.capacity} people`]] : []),
  ];

  return (
    <div className="bg-[#F7F0E3]">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#234436]">{christmas.category}</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] text-[#A51D2D] md:text-7xl">{christmas.name}</h1>
          <p className="mt-4 font-display text-xl text-[#234436] md:text-2xl">{christmas.tagline}</p>
          <p className="mt-4 text-base leading-relaxed text-brown-soft md:text-lg">{christmas.shortDescription}</p>
          <a href="#book" className="mt-6 inline-block font-semibold text-[#A51D2D] underline">
            {christmas.date} · {christmas.timings} · {christmas.venue}
          </a>
        </div>
        <div className="mx-auto w-full max-w-md">
          <Poster />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6 md:px-8">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {details.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-dashed border-[#234436]/30 bg-white/60 p-4">
              <dt className="text-[11px] font-bold uppercase tracking-wide text-[#A51D2D]">{label}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#234436]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <Reveal>
          <h2 className={heading}>About the event</h2>
          {christmasAbout.map((p) => (
            <p key={p} className="mt-4 text-base leading-relaxed text-brown-soft md:text-lg">{p}</p>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <h2 className={heading}>What&apos;s inside the box?</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {christmasActivities.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-[#234436]/15 bg-white/75 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm text-[#A51D2D]">{String(i + 1).padStart(2, "0")}</span>
                    <Icon size={22} strokeWidth={1.75} className="text-[#234436]" />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-[#234436]">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brown-soft">{a.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-2 md:px-8">
        <Reveal>
          <h2 className={heading}>How it works</h2>
          <ol className="mt-6 flex flex-col gap-3">
            {christmasSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-base text-brown-soft">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#234436] text-xs font-bold text-[#F7F0E3]">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-brown-soft">
            The experience is designed to be independent and does not require continuous instructions from an event host.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className={heading}>Who is it for?</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {christmasAudience.map((item) => (
              <li key={item} className="rounded-2xl bg-white/70 px-4 py-3 text-base text-brown-soft">{item}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-brown-soft">No prior painting, puzzle-solving or creative experience is required.</p>
        </Reveal>
      </section>

      <section id="book" className="scroll-mt-20 px-5 py-16 text-center">
        <h2 className={`${heading} mx-auto max-w-2xl`}>Consider this your official excuse to make Christmas plans.</h2>
        <p className="mt-4 font-semibold text-[#A51D2D]">23rd December. Melting Point. {christmas.price}.</p>
        <div className="mt-8">
          <Registration />
        </div>
        <p className="mt-8 font-display text-2xl text-[#234436]">see you there :)</p>
      </section>
    </div>
  );
}
