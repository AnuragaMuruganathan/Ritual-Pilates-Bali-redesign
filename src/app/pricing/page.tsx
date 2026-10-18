import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { memberships, packs, priceNote } from "@/data/pricing";
import { PageHero } from "@/components/PageHero";
import { PlanCard } from "@/components/PlanCard";
import { Reveal } from "@/components/Reveal";
import { FindUs } from "@/components/FindUs";
import { EndScreen } from "@/components/EndScreen";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Class packs and unlimited memberships at Ritual Pilates Studio, Canggu.",
};

const intro = packs.find((p) => p.featured)!;
const otherPacks = packs.filter((p) => p !== intro);

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        intro="Start with three classes, or make it a daily ritual with unlimited access."
        image="/images/strength-ritual.jpg"
        imageAlt="Two clients training on Reformers in front of the Ritual Pilates sign"
        position="center 35%"
      />

      <section className="section container-x space-y-16 pb-4! md:space-y-24">
        {/* Intro offer spotlight: the page's single dark highlight */}
        <Reveal className="grid overflow-hidden rounded-card bg-espresso text-stone lg:grid-cols-12">
          <div className="relative min-h-64 lg:col-span-5">
            <Image
              src="/images/balance-ritual.jpg"
              alt="Two clients in a side stretch on their Reformers"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[35%_center]"
            />
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-7 lg:p-12">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h2 className="display text-3xl md:text-5xl">{intro.name}</h2>
              <span className="meta text-stone/80">{intro.validity}</span>
            </div>
            <div>
              <div className="flex items-start gap-2">
                <span className="mt-2 text-base font-medium text-stone/80">Rp</span>
                <span className="text-7xl font-extralight leading-none md:text-8xl">{intro.price}</span>
              </div>
              <p className="mt-3 text-base text-stone/80">
                {intro.credits} · {priceNote(intro)}
              </p>
            </div>
            <div className="flex flex-col gap-6 border-t border-stone/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone/85">
                {intro.perks?.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <span className="size-1 rotate-45 bg-current" />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Hi Ritual Pilates! I’d like to purchase the ${intro.name} (Rp${intro.price}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light shrink-0"
              >
                Claim intro offer
              </a>
            </div>
          </div>
        </Reveal>

        <PlanRow title="Class packs" note="Prices in IDR. Validity starts from your first booking.">
          <Reveal className="grid gap-4 sm:grid-cols-3">
            {otherPacks.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </Reveal>
        </PlanRow>

        <PlanRow title="Memberships" note="Unlimited classes, booked your way.">
          <Reveal className="grid gap-4 md:grid-cols-2">
            {memberships.map((p) => (
              <PlanCard key={p.name} plan={p} size="lg" />
            ))}
          </Reveal>
        </PlanRow>
      </section>

      <EndScreen>
        <FindUs title="See you on the Reformer" />
      </EndScreen>
    </>
  );
}

function PlanRow({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-3 md:mb-8 md:flex-row md:items-end">
        <h2 className="display text-3xl text-espresso md:text-5xl">{title}</h2>
        <p className="text-sm text-taupe">{note}</p>
      </div>
      {children}
    </div>
  );
}
