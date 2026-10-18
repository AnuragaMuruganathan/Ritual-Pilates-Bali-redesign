import Image from "next/image";
import type { ReactNode } from "react";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";
import { StarField } from "./StarsBand";

type Props = {
  title: string;
  intro: string;
  /** Omit for a compact star-field header on pages people visit for information */
  image?: string;
  imageAlt?: string;
  position?: string;
  children?: ReactNode;
};

export function PageHero({ title, intro, image, imageAlt = "", position = "center", children }: Props) {
  if (!image) {
    return (
      <section className="relative overflow-hidden bg-ink pb-16 pt-40 text-white md:pb-24 md:pt-52">
        <StarField />
        <Reveal className="container-x relative">
          <h1 className="display text-[clamp(2.5rem,9vw,7rem)] leading-[0.95]">{title}</h1>
          <div className="mt-6 max-w-md border-t border-white/20 pt-6 md:mt-8">
            <p className="text-lg font-light leading-relaxed text-white/85 md:text-xl">{intro}</p>
            {children}
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section className="relative flex h-[80svh] min-h-[560px] flex-col justify-end overflow-hidden bg-ink text-white md:h-[90svh]">
      <Parallax amount={16} className="absolute -inset-y-[10%] inset-x-0">
        <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent" />

      <Reveal className="container-x relative pb-8 md:pb-12">
        <h1 className="display text-[clamp(2.5rem,10vw,8rem)] leading-[0.95]">{title}</h1>

        <div className="mt-6 border-t border-white/25 pt-6 md:mt-8 md:pt-8">
          <div className="max-w-md">
            <p className="text-lg font-light leading-relaxed text-white/90 md:text-xl">{intro}</p>
            {children}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
