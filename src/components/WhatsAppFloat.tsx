"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

/** Appears once the visitor scrolls past the first screen, so it never covers hero CTAs, and hides over the footer. */
export function WhatsAppFloat() {
  const [scrolled, setScrolled] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const pathname = usePathname();
  const show = scrolled && !atFooter;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Step aside while the footer is on screen so it never covers footer content
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <a
      id="wa-float"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-espresso text-stone shadow-[0_10px_30px_-8px_rgb(54_43_32/0.6)] transition-[opacity,transform,background-color] duration-500 ease-[var(--ease-ritual)] hover:bg-espresso-deep md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
