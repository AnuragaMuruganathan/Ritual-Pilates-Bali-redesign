"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { schedule, type Slot } from "@/data/schedule";
import { waLink } from "@/lib/whatsapp";
import { ArrowIcon } from "./Icons";

const tone: Record<string, string> = {
  "Daily Ritual": "bg-espresso",
  "Strength Ritual": "bg-clay",
  "Balance Ritual": "bg-sage",
  "Beginner’s Ritual": "bg-sand",
};

const formatTime = (t: string) => `${t} ${Number(t.split(":")[0]) < 12 ? "am" : "pm"}`;

function SlotCard({ s, day }: { s: Slot; day: string }) {
  const time = formatTime(s.time);
  return (
    <a
      href={waLink(`Hi Ritual Pilates! I’d like to book ${s.cls} on ${day} at ${time} with ${s.coach}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl bg-mist p-4 ring-1 ring-espresso/10 transition-colors duration-300 hover:bg-espresso hover:text-stone lg:flex-col lg:items-stretch lg:gap-2 lg:rounded-none lg:bg-transparent lg:px-3 lg:py-4 lg:ring-0"
    >
      <span className="flex shrink-0 items-center justify-between lg:w-full">
        <span className="w-[5.5rem] text-lg font-light tabular-nums lg:w-auto lg:text-xl">{time}</span>
        <ArrowIcon className="hidden size-4 opacity-40 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 lg:block" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span className={`size-2 shrink-0 rounded-full ${tone[s.cls]} group-hover:ring-1 group-hover:ring-stone`} />
          {s.cls}
        </span>
        <span className="mt-1 block text-xs text-taupe group-hover:text-stone/80">with {s.coach}</span>
      </span>
      <span className="meta flex items-center gap-1.5 text-espresso group-hover:text-stone lg:hidden">
        Book <ArrowIcon className="size-3.5" />
      </span>
    </a>
  );
}

export function ScheduleBoard() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Left/Right/Home/End move between days, as screen-reader users expect from a tab list
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = schedule.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      {/* Mobile / tablet: day tabs */}
      <div className="lg:hidden">
        <div
          role="tablist"
          aria-label="Day of week"
          onKeyDown={onKeyDown}
          className="grid grid-cols-6 gap-1 rounded-full bg-mist p-1 ring-1 ring-espresso/10"
        >
          {schedule.map((d, i) => (
            <button
              key={d.day}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`day-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls="day-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`meta min-h-11 rounded-full transition-colors ${active === i ? "bg-espresso text-stone" : "text-espresso"}`}
            >
              {d.short}
            </button>
          ))}
        </div>
        <div id="day-panel" role="tabpanel" aria-labelledby={`day-tab-${active}`} className="mt-4 space-y-2">
          {schedule[active].slots.map((s) => (
            <SlotCard key={s.time} s={s} day={schedule[active].day} />
          ))}
        </div>
      </div>

      {/* Desktop: full week as a timetable */}
      <div className="hidden grid-cols-6 gap-x-4 lg:grid">
        {schedule.map((d) => (
          <div key={d.day}>
            <h3 className="label border-b border-espresso/25 pb-3 text-espresso">{d.day}</h3>
            <div className="divide-y divide-espresso/10">
              {d.slots.map((s) => (
                <SlotCard key={s.time} s={s} day={d.day} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-taupe">
        {Object.entries(tone).map(([name, c]) => (
          <span key={name} className="flex items-center gap-2">
            <span className={`size-2.5 rounded-full ${c}`} />
            {name}
          </span>
        ))}
        <span className="basis-full sm:ml-auto sm:basis-auto">All classes are 50 minutes. Timetable may change weekly.</span>
      </div>
    </>
  );
}
