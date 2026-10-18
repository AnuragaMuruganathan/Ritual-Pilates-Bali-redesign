"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-hero-img]", { scale: 1.25, duration: 2.4 })
          .from("[data-hero-mark]", { yPercent: 105, duration: 1.6 }, 0.2)
          .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1.2, stagger: 0.1 }, 0.8);

        gsap.to("[data-hero-media]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-content]", {
          yPercent: -20,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-white">
      <div data-hero-media className="absolute inset-0">
        <Image
          data-hero-img
          src="/images/studio.jpg"
          alt="Ritual Pilates studio with arched mirrors, Reformers and a starlit ceiling"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40" />

      <div data-hero-content className="container-x relative flex h-full flex-col justify-end pb-10 md:pb-14">
        {/* Decorative wordmark, sized to sit below the lit sign in the photo. Hidden on phones, where it would stack right under the sign. */}
        <div aria-hidden className="hidden overflow-hidden md:block md:w-[62%]">
          <Image
            data-hero-mark
            src="/logo/wordmark-white.png"
            alt=""
            width={2099}
            height={502}
            sizes="(min-width: 1408px) 840px, (min-width: 768px) 60vw, 92vw"
            loading="eager"
            className="h-auto w-full"
          />
        </div>

        <div className="grid gap-6 border-t border-white/25 pt-6 md:mt-10 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
          <div data-hero-fade className="max-w-xl">
            <h1 className="text-2xl font-light leading-snug text-white md:text-xl md:leading-relaxed">
              Reformer Pilates under the stars, in the heart of Canggu.
            </h1>
            <p className="mt-1 text-base font-light text-white/75 md:text-lg">Not a habit — a ritual.</p>
          </div>
          <div data-hero-fade>
            <div className="btn-row">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                Book a class
              </a>
              <Link href="/classes" className="btn btn-ghost-light">
                Explore classes
              </Link>
            </div>
            <p className="mt-3 text-xs text-white/70 md:text-right">Opens WhatsApp — we’ll confirm your spot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
