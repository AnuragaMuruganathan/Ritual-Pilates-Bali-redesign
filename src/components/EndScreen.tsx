import type { ReactNode } from "react";
import { Footer } from "./Footer";

/**
 * Closing section + footer. On desktop the pair fills exactly the screen area
 * below the fixed header (5rem matches its md:h-20), so nothing sits under
 * the header bar. The section stretches into whatever height the footer
 * leaves, and grows instead of overlapping when its content needs more room.
 */
export function EndScreen({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col lg:min-h-[calc(100svh-5rem)]">
      <div className="flex flex-1 flex-col *:flex-1">{children}</div>
      <Footer />
    </div>
  );
}
