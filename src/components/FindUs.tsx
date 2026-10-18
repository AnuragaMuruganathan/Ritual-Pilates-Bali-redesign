import { site } from "@/data/site";
import { ClockIcon, PinIcon } from "./Icons";
import { MapEmbed } from "./MapEmbed";
import { Reveal } from "./Reveal";

export function FindUs({ title = "Find us in Canggu" }: { title?: string }) {
  return (
    <section className="container-x grid gap-4 pb-10 pt-4 lg:grid-cols-12 short:pb-4!">
      <Reveal className="flex flex-col gap-8 rounded-card bg-mist p-6 text-espresso ring-1 ring-espresso/10 md:p-10 lg:col-span-7 short:gap-5! short:md:p-6!">
        <h2 className="display text-3xl md:text-4xl short:md:text-3xl!">{title}</h2>

        <div className="grid gap-6 text-sm sm:grid-cols-[1fr_auto] sm:gap-8">
          <div className="flex gap-4">
            <PinIcon className="mt-0.5 size-5 shrink-0 text-espresso/70" />
            <address className="not-italic leading-relaxed text-taupe">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div className="flex gap-4">
            <ClockIcon className="mt-0.5 size-5 shrink-0 text-espresso/70" />
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 whitespace-nowrap leading-relaxed text-taupe">
              {site.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt className="text-espresso">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="btn-row mt-auto">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            Get directions
          </a>
        </div>
      </Reveal>

      <MapEmbed className="lg:col-span-5" />
    </section>
  );
}
