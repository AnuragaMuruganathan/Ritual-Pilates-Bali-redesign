import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { ClassesShowcase } from "@/components/home/ClassesShowcase";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { StarsBand } from "@/components/StarsBand";
import { FindUs } from "@/components/FindUs";
import { EndScreen } from "@/components/EndScreen";
import { Reveal } from "@/components/Reveal";
import { waLink } from "@/lib/whatsapp";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ClassesShowcase />
      <StarsBand>
        <Reveal className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
          <h2 className="display max-w-5xl text-4xl sm:text-6xl lg:text-8xl">Move under the stars</h2>
          <p className="mt-6 max-w-md text-base font-light text-white/85 md:text-lg">
            Where movement becomes more than exercise.
          </p>
          <div className="btn-row btn-row-center mt-10 w-full sm:w-auto">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Book a class
            </a>
            <Link href="/schedule" className="btn btn-ghost-light">
              View schedule
            </Link>
          </div>
        </Reveal>
      </StarsBand>
      <PricingTeaser />
      <EndScreen>
        <FindUs />
      </EndScreen>
    </>
  );
}
