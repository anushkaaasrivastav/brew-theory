"use client";

import { FormEvent, useState } from "react";
import { redButton } from "./ExploreButton";
import { useIsPast } from "./useIsPast";
import { christmas } from "@/lib/christmas";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const input =
  "w-full rounded-xl border border-[#234436]/25 bg-white px-4 py-3 text-base text-brown focus:border-[#A51D2D]";

export function Registration() {
  const past = useIsPast();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  if (past) return <p className="font-display text-xl text-[#234436]">This event has ended. Thank you for joining us.</p>;

  const formReady = christmas.registrationsOpen && Boolean(accessKey);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = new FormData(e.currentTarget);
    data.append("access_key", accessKey ?? "");
    data.append("subject", `New registration: ${christmas.name}`);
    data.append("from_name", "The Brew Theory Website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await res.json();
      setStatus(result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {status === "success" ? (
        <p role="status" className="max-w-sm rounded-2xl bg-white p-6 font-semibold text-[#234436]">
          Got it. We&apos;ll call you to confirm your spot. Your booking is not confirmed until then.
        </p>
      ) : formReady && open ? (
        <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white/70 p-5 text-left">
          <label className="block text-sm font-medium text-brown">
            Name
            <input name="name" required autoComplete="name" className={`${input} mt-1.5 mb-4`} />
          </label>
          <label className="block text-sm font-medium text-brown">
            Number of people
            <input name="number_of_people" type="number" min={1} max={20} step={1} required inputMode="numeric" className={`${input} mt-1.5 mb-4`} />
          </label>
          <label className="block text-sm font-medium text-brown">
            Phone number
            <input name="phone" type="tel" required autoComplete="tel" pattern="(\+91[ \-]?)?[6-9][0-9]{4}[ ]?[0-9]{5}" title="Enter a 10 digit Indian mobile number" className={`${input} mt-1.5`} />
          </label>
          {/* spam trap: people never see or tick this */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          <p className="mt-3 text-xs text-brown-soft">We use your number only to contact you about this event.</p>
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm text-[#A51D2D]">
              That did not go through. Please try again, or email thebrewtheory.co@gmail.com.
            </p>
          )}
          <button type="submit" disabled={status === "loading"} className={`${redButton} mt-4 w-full`}>
            {status === "loading" ? "Sending…" : "Send my details"}
          </button>
        </form>
      ) : formReady ? (
        <button type="button" onClick={() => setOpen(true)} className={redButton}>
          Book your Christmas
        </button>
      ) : (
        <p className="rounded-full border-2 border-dashed border-[#A51D2D]/50 px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#A51D2D]">
          Registrations opening soon
        </p>
      )}
      {christmas.bookMyShowUrl && (
        <a href={christmas.bookMyShowUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#234436] underline">
          Also on BookMyShow
        </a>
      )}
      <p className="text-sm text-brown-soft">send this to the gc. you&apos;ve got plans now.</p>
    </div>
  );
}
