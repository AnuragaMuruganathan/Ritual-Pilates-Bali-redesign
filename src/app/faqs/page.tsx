import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { ClosingBand } from "@/components/ClosingBand";
import { EndScreen } from "@/components/EndScreen";
import { WhatsAppIcon } from "@/components/Icons";
import { faqs, topicId } from "@/data/faqs";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Booking, pricing, beginners, cancellations and what to bring to Ritual Pilates Studio.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero title="FAQs" intro="Everything you need before your first ritual." />

      <section className="section container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="FAQ topics" className="lg:col-span-4">
          <ul className="border-t border-espresso/15 lg:sticky lg:top-28">
            {faqs.map((g, i) => (
              <li key={g.topic}>
                <a
                  href={`#${topicId(g.topic)}`}
                  className="group flex items-baseline gap-4 border-b border-espresso/15 py-4 text-espresso transition-colors hover:text-taupe md:py-5"
                >
                  <span className="w-6 shrink-0 text-sm font-light tabular-nums text-espresso/50">0{i + 1}</span>
                  <span className="display flex-1 text-xl transition-transform duration-500 ease-[var(--ease-ritual)] group-hover:translate-x-1.5 md:text-2xl">
                    {g.topic}
                  </span>
                  <span className="text-xs tabular-nums text-taupe">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-8">
          <FaqList />
        </div>
      </section>

      <EndScreen>
        <ClosingBand title="Still curious?" text="We reply fast on WhatsApp.">
          <a href={waLink("Hi Ritual Pilates! I have a question.")} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <WhatsAppIcon className="size-4" /> Ask us
          </a>
          <Link href="/contact" className="btn btn-ghost-light">
            Contact
          </Link>
        </ClosingBand>
      </EndScreen>
    </>
  );
}
