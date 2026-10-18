import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { classes } from "@/data/classes";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ClosingBand } from "@/components/ClosingBand";
import { EndScreen } from "@/components/EndScreen";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Classes",
  description: "Four signature 50-minute Reformer Pilates classes — Daily, Strength, Balance and Beginner’s Ritual.",
};

export default function ClassesPage() {
  return (
    <>
      <PageHero
        title="Classes"
        intro="Four signature rituals. Fifty minutes each. One Reformer, all yours."
        image="/images/daily-ritual.jpg"
        imageAlt="Clients reaching overhead on Reformers in the Daily Ritual class"
        position="center 30%"
      />

      <Reveal className="section container-x grid gap-5 md:grid-cols-2">
        {classes.map((c, i) => (
          <article
            key={c.slug}
            id={c.slug}
            className="group flex scroll-mt-28 flex-col overflow-hidden rounded-card bg-mist ring-1 ring-espresso/10"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={c.image}
                alt={`${c.name} class`}
                fill
                sizes="(min-width: 768px) 46vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-ritual)] group-hover:scale-[1.04]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8">
              <span className="meta text-espresso/50 tabular-nums">Ritual 0{i + 1}</span>
              <h2 className="display mt-2 text-3xl text-espresso md:text-4xl">{c.name}</h2>

              <ul className="mt-5 flex flex-wrap gap-2">
                {[c.duration, c.level, c.focus].map((t) => (
                  <li key={t} className="meta rounded-full border border-espresso/25 px-3.5 py-1.5 text-espresso">
                    {t}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-base leading-relaxed text-taupe">{c.description}</p>

              <div className="btn-row mt-auto pt-8">
                <a
                  href={waLink(`Hi Ritual Pilates! I’d like to book a ${c.name} class.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  Book this class
                </a>
                <Link href="/schedule" className="btn btn-ghost-dark">
                  See times
                </Link>
              </div>
            </div>
          </article>
        ))}
      </Reveal>

      <EndScreen>
        <ClosingBand title="Not sure where to start?" text={"Begin with the Intro Offer — three classes for Rp600K."}>
          <Link href="/pricing" className="btn btn-light">
            Intro offer
          </Link>
          <Link href="/schedule" className="btn btn-ghost-light">
            Schedule
          </Link>
        </ClosingBand>
      </EndScreen>
    </>
  );
}
