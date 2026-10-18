"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { classes } from "@/data/classes";
import { ClassCard } from "@/components/ClassCard";
import { ArrowIcon } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

export function ClassesShowcase() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-card]", {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-grid]", start: "top 85%", once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="section bg-mist py-10! md:py-16!">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="display text-4xl text-espresso sm:text-5xl lg:text-6xl">
            Discover your ritual
          </h2>
          <Link href="/classes" className="btn btn-ghost-dark hidden shrink-0 self-start md:inline-flex lg:self-auto">
            All classes <ArrowIcon className="size-4" />
          </Link>
        </div>

        {/* Swipeable row on phones so each card gets room; grid from sm up */}
        <div
          data-grid
          className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-14 lg:grid-cols-4 lg:gap-5"
        >
          {classes.map((c) => (
            <div key={c.slug} data-card className="w-[74%] shrink-0 snap-start sm:w-auto">
              <ClassCard c={c} />
            </div>
          ))}
        </div>

        <Link href="/classes" className="btn btn-ghost-dark mt-8 w-full md:hidden">
          All classes <ArrowIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}
