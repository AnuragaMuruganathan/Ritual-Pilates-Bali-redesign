import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { FindUs } from "@/components/FindUs";
import { EndScreen } from "@/components/EndScreen";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ritual Pilates Studio in Canggu, Bali.",
};

const channels = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsappDisplay, href: waLink("Hi Ritual Pilates!"), external: true },
  { icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}`, external: false },
  { icon: InstagramIcon, label: "Instagram", value: site.instagramHandle, href: site.instagram, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" intro="Questions, bookings or private sessions — we’re here." />

      <section className="section container-x space-y-5 pb-4!">
        <Reveal className="grid gap-4 md:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href, external }, i) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group flex min-w-0 items-center gap-5 rounded-card p-6 transition-colors md:p-7 ${
                i === 0
                  ? "bg-espresso text-stone hover:bg-espresso-deep"
                  : "bg-mist text-espresso ring-1 ring-espresso/10 hover:bg-espresso hover:text-stone"
              }`}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-current/30">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="label block opacity-75">{label}</span>
                <span className="mt-1 block truncate text-base md:text-lg">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="relative hidden overflow-hidden rounded-card lg:col-span-5 lg:block">
            <Image
              src="/images/daily-ritual.jpg"
              alt="Clients reaching overhead on Reformers"
              fill
              sizes="40vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>
      </section>

      <EndScreen>
        <FindUs />
      </EndScreen>
    </>
  );
}
