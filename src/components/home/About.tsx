import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";

const stats = [
  { value: "50", label: "Minute classes" },
  { value: "8", label: "Reformers per class" },
  { value: "4", label: "Signature rituals" },
];

export function About() {
  return (
    <section className="section container-x grid items-center py-10! md:py-16! gap-12 md:grid-cols-12 md:gap-12">
      <Reveal className="md:col-span-6 lg:col-span-7">
        <h2 className="display text-4xl text-espresso sm:text-5xl lg:text-7xl">
          Your time.
          <br />
          Your ritual.
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-taupe md:text-lg">
          A luxury boutique Reformer studio made for one thing — your moment of calm, under a ceiling of stars.
        </p>

        <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-espresso/15 md:mt-14">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse justify-end pt-6 ${i > 0 ? "border-l border-espresso/15 pl-4 md:pl-6" : "pr-4"}`}>
              <dt className="meta mt-2 text-taupe">{s.label}</dt>
              <dd className="text-4xl font-extralight leading-none text-espresso tabular-nums md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* Arch framing the studio's arched mirrors */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full md:col-span-6 lg:col-span-5">
        <Parallax amount={12} className="absolute -inset-y-[8%] inset-x-0">
          <Image
            src="/images/studio.jpg"
            alt="The backlit Ritual Pilates sign above a row of Reformers"
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-[50%_center]"
          />
        </Parallax>
      </div>
    </section>
  );
}
