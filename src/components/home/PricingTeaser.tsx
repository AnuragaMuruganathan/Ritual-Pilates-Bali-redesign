import Link from "next/link";
import { packs, memberships, priceNote, type Plan } from "@/data/pricing";
import { Reveal } from "@/components/Reveal";
import { StarField } from "@/components/StarsBand";
import { ArrowIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";

const buyLink = (plan: Plan) => waLink(`Hi Ritual Pilates! I’d like to purchase the ${plan.name} (Rp${plan.price}).`);

export function PricingTeaser() {
  const [intro, ...rest] = packs;
  const rows = [...rest, memberships[0]];

  return (
    <section className="section container-x grid grid-cols-1 gap-4 pb-4! pt-10! md:pt-16! lg:grid-cols-12 lg:gap-5">
      {/* Intro offer: the one dark highlight of the section */}
      <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-card bg-espresso-deep p-7 text-stone md:p-10 lg:col-span-5">
        <StarField />
        <div className="relative">
          <h2 className="display text-4xl text-white sm:text-5xl">
            Begin with
            <br />3 classes
          </h2>
          <div className="mt-10 flex items-start gap-2">
            <span className="mt-2 text-sm font-medium text-stone/80">Rp</span>
            <span className="text-7xl font-extralight leading-none text-white md:text-8xl">{intro.price}</span>
          </div>
          <p className="mt-4 text-sm text-stone/80">
            {intro.validity} · {priceNote(intro)}
          </p>
          {intro.perks && (
            <ul className="mt-6 space-y-2 text-base text-stone/85">
              {intro.perks.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="size-1 rotate-45 bg-current" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
        <a href={buyLink(intro)} target="_blank" rel="noopener noreferrer" className="btn btn-light relative mt-10 w-full">
          Claim intro offer
        </a>
      </Reveal>

      {/* Price list: every other way in */}
      <div className="flex flex-col rounded-card bg-mist p-3 ring-1 ring-espresso/10 md:p-4 lg:col-span-7">
        <Reveal className="flex flex-1 flex-col" stagger={0.08}>
          {rows.map((p, i) => (
            <a
              key={p.name}
              href={buyLink(p)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-1 items-center gap-4 rounded-2xl px-3 py-5 transition-colors duration-300 hover:bg-stone sm:px-4 md:gap-8 md:px-6 md:py-6 ${
                i > 0 ? "border-t border-espresso/10" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <h3 className="label text-espresso">{p.name}</h3>
                <p className="mt-2 text-sm text-taupe">
                  {p.credits}
                  <span className="hidden sm:inline"> · {p.validity}</span>
                </p>
              </div>
              <div className="text-right text-espresso">
                <div className="flex items-start justify-end gap-1">
                  <span className="mt-1 text-xs font-medium text-taupe">Rp</span>
                  <span className="text-2xl font-extralight leading-none sm:text-4xl md:text-5xl">{p.price}</span>
                </div>
                <div className="mt-1.5 text-xs text-taupe">{priceNote(p)}</div>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-espresso/25 text-espresso transition-colors duration-300 group-hover:border-espresso group-hover:bg-espresso group-hover:text-stone sm:size-11">
                <ArrowIcon className="size-4" />
              </span>
              <span className="sr-only">Buy on WhatsApp</span>
            </a>
          ))}
        </Reveal>

        <Link href="/pricing" className="btn btn-dark mt-3 w-full">
          Packages &amp; memberships <ArrowIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}
