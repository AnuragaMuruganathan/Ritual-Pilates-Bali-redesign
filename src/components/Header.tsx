"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the full-screen menu is open: lock scroll, keep focus out of the page behind it, close on Escape
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const behind = [document.getElementById("main"), document.getElementById("wa-float")];
    behind.forEach((el) => el?.toggleAttribute("inert", open));
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Every page opens on dark imagery, so the bar starts light-on-dark.
  const solid = scrolled && !open;
  const light = !solid;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-[var(--ease-ritual)] ${
          solid
            ? "bg-stone/85 text-espresso shadow-[0_1px_0_rgb(80_65_50/0.12)] backdrop-blur-xl"
            : "bg-transparent text-white"
        }`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/55 to-transparent transition-opacity duration-500 ${
            solid || open ? "opacity-0" : "opacity-100"
          }`}
        />
        <div className="container-x relative flex h-16 items-center justify-between md:h-20">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Ritual Pilates Studio — home" className="relative block h-7 w-[84px] md:h-9 md:w-[104px]">
            <Image
              src="/logo/logo-white.png"
              alt=""
              fill
              loading="eager"
              sizes="104px"
              className={`object-contain transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`}
            />
            <Image
              src="/logo/logo-brown.png"
              alt=""
              fill
              loading="eager"
              sizes="104px"
              className={`object-contain transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative py-2 text-[0.85rem] font-semibold uppercase tracking-[0.18em]"
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-ritual)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn hidden min-h-11 px-5 text-[0.78rem] sm:inline-flex ${solid ? "btn-dark" : "btn-ghost-light"}`}
            >
              Book a class
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-11 place-items-center lg:hidden"
            >
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-ritual)] ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-ritual)] ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Always mounted; a CSS clip-path wipe replaces the old JS animation library */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-espresso-deep px-5 pb-8 pt-24 text-stone transition-[clip-path,visibility] duration-700 ease-[var(--ease-ritual)] lg:hidden ${
          open ? "visible [clip-path:inset(0_0_0%_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
          {nav.map((item, i) => (
            <div
              key={item.href}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              className={`transition-[opacity,transform] duration-600 ease-[var(--ease-ritual)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`display block py-2 text-4xl sm:text-5xl ${pathname === item.href ? "text-white" : "text-stone/80"}`}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-4 border-t border-stone/20 pt-6">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <WhatsAppIcon className="size-4" /> Book
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid size-11 place-items-center rounded-full border border-stone/30"
          >
            <InstagramIcon className="size-5" />
          </a>
        </div>
      </div>
    </>
  );
}
