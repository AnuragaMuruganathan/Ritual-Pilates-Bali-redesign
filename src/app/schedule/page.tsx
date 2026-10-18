import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ScheduleBoard } from "@/components/ScheduleBoard";
import { ClosingBand } from "@/components/ClosingBand";
import { EndScreen } from "@/components/EndScreen";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Weekly Reformer Pilates timetable at Ritual Pilates Studio, Canggu. Monday to Saturday mornings.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero title="Schedule" intro="Monday to Saturday mornings. Tap any class to reserve your Reformer on WhatsApp." />

      <section className="section container-x">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-espresso/15 pb-6 md:mb-10 md:flex-row md:items-end">
          <h2 className="display text-3xl text-espresso md:text-5xl">Weekly timetable</h2>
          <dl className="flex gap-8 text-sm text-taupe">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="label text-espresso">{h.days}</dt>
                <dd className="mt-1">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ScheduleBoard />
      </section>

      <EndScreen>
        <ClosingBand title="Can’t find your time?" text={"Message us — we’ll help you find a spot."}>
          <a
            href={waLink("Hi Ritual Pilates! Could you help me find a class time?")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light"
          >
            Message us
          </a>
          <Link href="/classes" className="btn btn-ghost-light">
            Our classes
          </Link>
        </ClosingBand>
      </EndScreen>
    </>
  );
}
