"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { PinIcon } from "./Icons";

/** Map placeholder that only loads Google Maps (and its scripts) once the visitor asks for it. */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative min-h-[360px] overflow-hidden sm:min-h-[300px] rounded-card bg-espresso-deep text-stone ${className}`}>
      {loaded ? (
        <iframe
          title="Map showing Ritual Pilates Studio in Canggu"
          src={site.mapsEmbed}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_sepia(0.25)_contrast(0.95)]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(219 218 214) 1px, transparent 1px), linear-gradient(90deg, rgb(219 218 214) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-stone/30 bg-espresso-deep">
            <PinIcon className="size-6" />
          </span>
          <p className="relative max-w-[16rem] text-sm leading-relaxed text-stone/85">
            {site.address[0]}, {site.address[1]}
          </p>
          <div className="btn-row btn-row-center relative">
            <button type="button" onClick={() => setLoaded(true)} className="btn btn-light">
              Show map
            </button>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Google Maps
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
