"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const subjects = ["Booking", "Packages & memberships", "Private session", "General"];

const field =
  "mt-2 w-full rounded-2xl border border-espresso/20 bg-stone px-4 py-3.5 text-base text-espresso outline-none transition-colors placeholder:text-taupe/60 focus-visible:border-espresso focus-visible:ring-2 focus-visible:ring-espresso/20";

export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = `Hi Ritual Pilates! I’m ${data.get("name")}.\nSubject: ${subject}\n\n${data.get("message")}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="h-full rounded-card bg-mist p-6 ring-1 ring-espresso/10 md:p-10">
      <h2 className="display text-3xl text-espresso md:text-4xl">Send a message</h2>

      <fieldset className="mt-8">
        <legend className="label text-espresso">Topic</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={subject === s}
              onClick={() => setSubject(s)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                subject === s ? "border-espresso bg-espresso text-stone" : "border-espresso/25 text-espresso hover:border-espresso"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="label text-espresso">Name</span>
        <input name="name" required autoComplete="name" spellCheck={false} className={field} placeholder="e.g. Sarah" />
      </label>

      <label className="mt-5 block">
        <span className="label text-espresso">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          className={`${field} resize-none`}
          placeholder="e.g. Is there a beginner class on Saturday?"
        />
      </label>

      <button type="submit" className="btn btn-dark mt-8 w-full">
        <WhatsAppIcon className="size-4" /> Send via WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-taupe">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
