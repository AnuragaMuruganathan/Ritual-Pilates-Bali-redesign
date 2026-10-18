import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { InstagramIcon, MailIcon, PinIcon, WhatsAppIcon } from "./Icons";

const row = "flex gap-3 py-2.5 md:py-1.5 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer id="site-footer" className="bg-espresso-deep text-stone">
      <div className="container-x grid gap-10 pb-8 pt-10 md:grid-cols-12 md:gap-8 md:pb-6 md:pt-10">
        <div className="md:col-span-5">
          <Image src="/logo/logo-stone.png" alt="Ritual Pilates Studio" width={640} height={221} sizes="(min-width: 768px) 192px, 160px" className="h-auto w-40 md:w-48" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone/80">
            Luxury boutique Reformer Pilates in the heart of Canggu, Bali.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-8 md:col-span-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 w-fit md:min-h-9 items-center text-xs font-semibold uppercase tracking-[0.2em] text-stone/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="text-sm text-stone/80 md:col-span-4">
          <li>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={row}>
              <PinIcon className="mt-0.5 size-4 shrink-0" />
              <span>{site.address.join(", ")}</span>
            </a>
          </li>
          <li>
            <a href={waLink("Hi Ritual Pilates!")} target="_blank" rel="noopener noreferrer" className={row}>
              <WhatsAppIcon className="size-4 shrink-0" />
              {site.whatsappDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={row}>
              <MailIcon className="size-4 shrink-0" />
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={row}>
              <InstagramIcon className="size-4 shrink-0" />
              {site.instagramHandle}
            </a>
          </li>
        </ul>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-stone/15 py-3 text-xs uppercase tracking-[0.16em] text-stone/70 sm:flex-row sm:justify-between">
        <span>© 2026 Ritual Pilates Studio</span>
        <span>Canggu · Bali · Indonesia</span>
      </div>
    </footer>
  );
}
