"use client";

import { useId, useState } from "react";
import { faqs, topicId } from "@/data/faqs";
import { PlusIcon } from "./Icons";

function Item({ q, a, defaultOpen }: { q: string; a: string[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-espresso/15">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-espresso md:text-lg"
        >
          {q}
          <PlusIcon
            className={`size-5 shrink-0 transition-transform duration-500 ease-[var(--ease-ritual)] ${open ? "rotate-45" : ""}`}
          />
        </button>
      </h3>
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-450 ease-[var(--ease-ritual)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="max-w-2xl space-y-2 pb-6 text-sm leading-relaxed text-taupe md:text-base">
            {a.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqList() {
  return (
    <div className="space-y-12">
      {faqs.map((group, gi) => (
        <div key={group.topic} id={topicId(group.topic)} className="scroll-mt-28">
          <h2 className="display pb-4 text-2xl text-espresso md:text-3xl">{group.topic}</h2>
          <div className="border-t border-espresso/15">
            {group.items.map((it, i) => (
              <Item key={it.q} q={it.q} a={it.a} defaultOpen={gi === 0 && i === 0} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
