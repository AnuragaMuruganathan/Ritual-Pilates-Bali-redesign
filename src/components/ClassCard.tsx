import Image from "next/image";
import type { RitualClass } from "@/data/classes";
import { waLink } from "@/lib/whatsapp";
import { ArrowIcon } from "./Icons";

export function ClassCard({ c }: { c: RitualClass }) {
  return (
    <a
      href={waLink(`Hi Ritual Pilates! I’d like to book a ${c.name} class.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-[3/4.4] overflow-hidden rounded-t-full bg-espresso text-white"
    >
      <Image
        src={c.image}
        alt={`${c.name} class on the Reformer`}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 75vw"
        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-ritual)] group-hover:scale-110"
        style={{ objectPosition: c.cardPosition ?? "center" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <div className="meta text-white/80">
          {c.duration} · {c.level}
        </div>
        <h3 className="display mt-2 text-xl md:text-2xl">{c.name}</h3>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-ritual)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm leading-relaxed text-white/85">
            <span className="block pt-2">{c.short}</span>
          </p>
        </div>
        <span className="meta mt-4 inline-flex items-center gap-2">
          Book <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}
